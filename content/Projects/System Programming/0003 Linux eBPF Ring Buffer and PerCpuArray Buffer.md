---
title: "What is PerCpuArray and Ring Buffer in Linux eBPF?"
created: 2026-12-31
modified: 2026-12-31
tags: ["Rust", "eBPF"]
draft: true
---

## Introduction

What is PerCpuArray and Ring Buffer? These are two ways of allocating buffers in Linux eBPF and each one of them serves different purposes and exceeds in different areas. In this article I'll be diving into the difference between these two memory allocation methods.

## PerCpuArray

```mermaid title="PerCpuArray"
flowchart TB
	subgraph 10["PerCpuArray"]
		01["CPU 0"] --> 02["slot 0: Buf (4 KB)"]
		03["CPU 1"] --> 04["slot 0: Buf (4 KB)"]
		05["CPU 2"] --> 06["slot 0: Buf (4 KB)"]
	end
```

With PerCpuArray each events are assigned a CPU. It uses *CPU Circular* method to efficiently exchange data between user space and kernel space. The more physical CPU that comes with the system the faster throughput it can produce. 

```rust title="Kernel Mode: *-ebpf/src/main.rs"
use std::ffi::{CStr};
use aya::{maps::{RingBuf}, programs::TracePoint};
#[rustfmt::skip]
use log::{debug, warn};
use tokio::{io::unix::AsyncFd, signal};
use west_edr_common::ExecEvent;
// Put code that is shared with the eBPF program in this crate.
#[rustfmt::skip]
use west_edr_common as _;

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    env_logger::init();

    // Bump the memlock rlimit. This is needed for older kernels that don't use the
    // new memcg based accounting, see https://lwn.net/Articles/837122/
    let rlim = libc::rlimit {
        rlim_cur: libc::RLIM_INFINITY,
        rlim_max: libc::RLIM_INFINITY,
    };
    let ret = unsafe { libc::setrlimit(libc::RLIMIT_MEMLOCK, &rlim) };
    if ret != 0 {
        debug!("remove limit on locked memory failed, ret is: {ret}");
    }

    // This will include your eBPF object file as raw bytes at compile-time and load it at
    // runtime. This approach is recommended for most real-world use cases. If you would
    // like to specify the eBPF program at runtime rather than at compile-time, you can
    // reach for `Bpf::load_file` instead.
    let mut ebpf = aya::Ebpf::load(aya::include_bytes_aligned!(concat!(
        env!("OUT_DIR"),
        "/west-edr"
    )))?;
    match aya_log::EbpfLogger::init(&mut ebpf) {
        Err(e) => {
            // This can happen if you remove all log statements from your eBPF program.
            warn!("failed to initialize eBPF logger: {e}");
        }
        Ok(logger) => {
            // SAFETY: The logger owns its file descriptor, which stays open and unchanged
            // while the AsyncFd owns it. We only flush the logger, never replace it.
            let mut logger = unsafe {
                tokio::io::unix::AsyncFd::register_with_interest(
                    logger,
                    tokio::io::Interest::READABLE,
                )
            }?;
            tokio::task::spawn(async move {
                loop {
                    let mut guard = logger.readable_mut().await.unwrap();
                    guard.get_inner_mut().flush();
                    guard.clear_ready();
                }
            });
        }
    }
    let program: &mut TracePoint = ebpf.program_mut("west_edr").unwrap().try_into()?;
    program.load()?;
    program.attach("syscalls", "sys_enter_execve")?;

    // Gets Ring Buffer from kernel eBPF program
    let proc_event_rb  = RingBuf::try_from(ebpf.take_map("EVENTS").unwrap())?;
    let mut proc_event_fd = unsafe { AsyncFd::register(proc_event_rb)? };

    tokio::task::spawn(async move { 
        loop {
			// Waits until an event arrives
			let mut guard = proc_event_fd.readable_mut().await.unwrap();

			// Continues running while events are in queue
            while let Some(item) = guard.get_inner_mut().next() {
                // Returns if item size is less than ExecEvent data structure
				if item.len() < std::mem::size_of::<ExecEvent>() {
                    continue;
                }

				// Casting item into the ExecEvent data structure
                let event = unsafe { std::ptr::read_unaligned::<ExecEvent>(item.as_ptr().cast()) };
				// Converting [u8; 256] into string
                let filename = CStr::from_bytes_until_nul(&event.filename).map(|x|  x.to_string_lossy()).unwrap();

				// Printing out the information
                println!(
					"Timestamp: {}, Filename: {} ({}), PID: {}, TID: {}", 
					event.timestamp, 
					filename, 
					filename.len(), 
					event.pid, 
					event.tid
				);
            }

			// Informing all events are processed
            guard.clear_ready();
        }
    });

    let ctrl_c = signal::ctrl_c();
    println!("Waiting for Ctrl-C...");
    ctrl_c.await?;
    println!("Exiting...");

    Ok(())
}
```

```rust title="Common Library: -comm/src/lib.rs"
#![no_std]

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct ExecEvent {
    pub timestamp: u64,
    pub pid: u32,
    pub tid: u32,
    pub filename: [u8; 256],
    pub filename_len: u32
}
```

```rust title="User Mode: */src/main.rs"
#![no_std]
#![no_main]

use core::{mem::offset_of, ptr::addr_of_mut};
use west_edr_common::ExecEvent;
// Put code that is shared with user space in this crate.
#[rustfmt::skip]
use west_edr_common as _;
use aya_ebpf::{EbpfContext, helpers::generated::{bpf_ktime_get_ns, bpf_probe_read_user_str}, macros::{map, tracepoint}, maps::{RingBuf}, programs::TracePointContext};

// The sys_enter_exit has the following data structure. This will be used to
// retrieve the process events.
#[repr(C)]
pub struct SysEventExecveArgs {
    pub common_type: u16,
    pub common_flags: u8,
    pub common_preempt_count: u8,
    pub common_pid: u32,
    pub syscall_number: u32,
    pub _pad: u32,
    pub filename: *const u8,
    pub argv: *const u8,
    pub envp: *const u8
}

// Ring Buffer which will be used for sharing data with user mode program
#[map]
pub static EVENTS : RingBuf = RingBuf::with_byte_size(1024 * 1024, 0);

#[tracepoint]
pub fn west_edr(ctx: TracePointContext) -> u32 {
    match try_west_edr(ctx) {
        Ok(ret) => ret,
        Err(ret) => ret as u32 
    }
}

fn try_west_edr(ctx: TracePointContext) -> Result<u32, i32> {
    // Gets a pointer to filename
    let filename_ptr : *const u8  = unsafe { ctx.read_at(offset_of!(SysEventExecveArgs, filename))? };

    // Reserving the EVENTS
    let Some(mut entry) = EVENTS.reserve::<ExecEvent>(0 ) else {
        return Ok(0);
    };

    // Getting a pointer to the entry
    let ptr = entry.as_mut_ptr();

    // Copying event data into ring buffer
    unsafe {
        (*ptr).timestamp = bpf_ktime_get_ns();  // Getting current time stamp
        (*ptr).pid = ctx.tgid();                // Getting process id
        (*ptr).tid = ctx.pid();                 // Getting thread id

        // Getting filename length
        let filename_len = bpf_probe_read_user_str(addr_of_mut!((*ptr).filename).cast(), 256, filename_ptr.cast());

        // Assigning the filename length to (*ptr).filename_len
        (*ptr).filename_len = if filename_len > 0 { (filename_len - 1)  as u32 } else { 0 };
    }

    // Adding the event into queue
    entry.submit(0);

    Ok(0)
}

#[cfg(not(test))]
#[panic_handler]
fn panic(_info: &core::panic::PanicInfo) -> ! {
    loop {}
}

#[unsafe(link_section = "license")]
#[unsafe(no_mangle)]
static LICENSE: [u8; 13] = *b"Dual MIT/GPL\0";
```

```bash title="Output"
developer@linux:~/Documents/Programming/Rust/west-edr$ RUST_LOG=INFO cargo run
Timestamp: 24686437073725, Filename: /usr/bin/sed (12), PID: 17554, TID: 17554
Timestamp: 24686438811525, Filename: /usr/bin/cat (12), PID: 17555, TID: 17555
Timestamp: 24686441442295, Filename: /usr/bin/cat (12), PID: 17556, TID: 17556
```

It's suggested to use PerCpuArray Buffer whenever there are event data which needs to be filtered before sending to user space. A major disadvantage with this buffer is extra copy work that has to be completed to share the data with user mode program.

## Ring Buffer

```mermaid title="Ring Buffer"
flowchart TB
	subgraph 10["Ring Buffer"]
		01["CPU 0"] --> 02["Event A"]
		03["CPU 1"] --> 02
		04["CPU 2"] --> 02
		02 --> 05["Event B"]
		05 --> 06["Event C"]
		06 --> 07["Event D"]
	end
```


Ring Buffer uses *Multi-producer & Single Consumer (MPSC)* method to efficently share data between kernel space and user space. It's significantly better for sharing event data with user mode program since all events are added into a queue.

```rust title="Kernel Mode: *-ebpf/src/main.rs"
#![no_std]
#![no_main]

use core::{mem::offset_of, ptr::addr_of_mut};
use west_edr_common::ExecEvent;
// Put code that is shared with user space in this crate.
#[rustfmt::skip]
use west_edr_common as _;
use aya_ebpf::{EbpfContext, helpers::generated::{bpf_ktime_get_ns, bpf_probe_read_user_str}, macros::{map, tracepoint}, maps::{PerCpuArray, RingBuf}, programs::TracePointContext};

// The sys_enter_exit has the following data structure. This will be used to
// retrieve the process events.
#[repr(C)]
pub struct SysEventExecveArgs {
    pub common_type: u16,
    pub common_flags: u8,
    pub common_preempt_count: u8,
    pub common_pid: u32,
    pub syscall_number: u32,
    pub _pad: u32,
    pub filename: *const u8,
    pub argv: *const u8,
    pub envp: *const u8
}

// PerCpuArray Buffer which will be used for sharing data with user-mode program
#[map]
pub static EVENTS : PerCpuArray<ExecEvent> = PerCpuArray::with_max_entries(1, 0);

#[tracepoint]
pub fn west_edr(ctx: TracePointContext) -> u32 {
    match try_west_edr(ctx) {
        Ok(ret) => ret,
        Err(ret) => ret as u32 
    }
}

fn try_west_edr(ctx: TracePointContext) -> Result<u32, i32> {
    // Gets a pointer to filename
    let filename_ptr : *const u8  = unsafe { ctx.read_at(offset_of!(SysEventExecveArgs, filename))? };

    // Getting a pointer to the entry
    let Some(ptr) = EVENTS.get_ptr_mut(0) else {
        return Ok(0);
    };

    // Copying event data into ring buffer
    unsafe {
        (*ptr).timestamp = bpf_ktime_get_ns();  // Getting current time stamp
        (*ptr).pid = ctx.tgid();                // Getting process id
        (*ptr).tid = ctx.pid();                 // Getting thread id

        // Getting filename length
        let filename_len = bpf_probe_read_user_str(addr_of_mut!((*ptr).filename).cast(), 256, filename_ptr.cast());

        // Assigning the filename length to (*ptr).filename_len
        (*ptr).filename_len = if filename_len > 0 { (filename_len - 1)  as u32 } else { 0 };
    }

    Ok(0)
}

#[cfg(not(test))]
#[panic_handler]
fn panic(_info: &core::panic::PanicInfo) -> ! {
    loop {}
}

#[unsafe(link_section = "license")]
#[unsafe(no_mangle)]
static LICENSE: [u8; 13] = *b"Dual MIT/GPL\0";
```

```rust title="Common Library: -comm/src/lib.rs"
#![no_std]

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct ExecEvent {
    pub timestamp: u64,
    pub pid: u32,
    pub tid: u32,
    pub filename: [u8; 256],
    pub filename_len: u32
}
```

```rust title="User Mode: */src/main.rs"
use std::ffi::{CStr};
use aya::{programs::TracePoint};
use aya::maps::array::PerCpuArray;
#[rustfmt::skip]
use log::{debug, warn};
use tokio::{io::unix::AsyncFd, signal};
use west_edr_common::ExecEvent;
// Put code that is shared with the eBPF program in this crate.
#[rustfmt::skip]
use west_edr_common as _;

#[repr(transparent)]
#[derive(Clone, Copy)]
pub struct LocalExecEvent(ExecEvent);
unsafe impl aya::Pod for LocalExecEvent {}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    env_logger::init();

    // Bump the memlock rlimit. This is needed for older kernels that don't use the
    // new memcg based accounting, see https://lwn.net/Articles/837122/
    let rlim = libc::rlimit {
        rlim_cur: libc::RLIM_INFINITY,
        rlim_max: libc::RLIM_INFINITY,
    };
    let ret = unsafe { libc::setrlimit(libc::RLIMIT_MEMLOCK, &rlim) };
    if ret != 0 {
        debug!("remove limit on locked memory failed, ret is: {ret}");
    }

    // This will include your eBPF object file as raw bytes at compile-time and load it at
    // runtime. This approach is recommended for most real-world use cases. If you would
    // like to specify the eBPF program at runtime rather than at compile-time, you can
    // reach for `Bpf::load_file` instead.
    let mut ebpf = aya::Ebpf::load(aya::include_bytes_aligned!(concat!(
        env!("OUT_DIR"),
        "/west-edr"
    )))?;
    match aya_log::EbpfLogger::init(&mut ebpf) {
        Err(e) => {
            // This can happen if you remove all log statements from your eBPF program.
            warn!("failed to initialize eBPF logger: {e}");
        }
        Ok(logger) => {
            // SAFETY: The logger owns its file descriptor, which stays open and unchanged
            // while the AsyncFd owns it. We only flush the logger, never replace it.
            let mut logger = unsafe {
                tokio::io::unix::AsyncFd::register_with_interest(
                    logger,
                    tokio::io::Interest::READABLE,
                )
            }?;
            tokio::task::spawn(async move {
                loop {
                    let mut guard = logger.readable_mut().await.unwrap();
                    guard.get_inner_mut().flush();
                    guard.clear_ready();
                }
            });
        }
    }
    let program: &mut TracePoint = ebpf.program_mut("west_edr").unwrap().try_into()?;
    program.load()?;
    program.attach("syscalls", "sys_enter_execve")?;

    // Get PerCpuArray Buffer from kernel eBPF program
    let proc_event_pca: PerCpuArray<_, LocalExecEvent> = PerCpuArray::try_from(ebpf.take_map("EVENTS").unwrap())?;

    tokio::task::spawn(async move {
        let mut last_seen: Vec<u64> = Vec::new();

        loop {
            // Gets first row of data
            let Ok(data) = proc_event_pca.get(&0, 0) else {
                continue;
            };

            // Increasing vector size
            if last_seen.len() < data.len() {
                last_seen.resize(data.len(), 0);
            }
            
            // Enumerating through the data received from EVENTS
            for (cpu_id, raw) in data.iter().enumerate() {
                // Gets event which consists of ExecEvent data struc
                let event = raw.0;

                // Timestamp check to avoid duplicates and empty events
                if event.timestamp == 0 || event.timestamp == last_seen[cpu_id] {
                    continue;
                }

                // Converting filename to printable format
                let filename = CStr::from_bytes_until_nul(&event.filename).map(|x| x.to_string_lossy()).unwrap_or_default();

                // Prints all process activites
                println!("Timestamp: {}, Filename: {} ({}), PID: {}, TID: {}", event.timestamp, filename, event.filename_len, event.pid, event.tid);
            } 
        }
    }); 

    let ctrl_c = signal::ctrl_c();
    println!("Waiting for Ctrl-C...");
    ctrl_c.await?;
    println!("Exiting...");

    Ok(())
}
```

```bash title="Output"
developer@linux:~/Documents/Programming/Rust/west-edr$ RUST_LOG=INFO cargo run
Timestamp: 2156820183734, Filename: /usr/bin/cat (12), PID: 17251, TID: 17251
Timestamp: 2156845108533, Filename: /usr/bin/cat (12), PID: 17262, TID: 17262
Timestamp: 2156840647352, Filename: /usr/bin/cat (12), PID: 17260, TID: 17260
Timestamp: 2156835599236, Filename: /usr/bin/cat (12), PID: 17258, TID: 17258
Timestamp: 2156842797020, Filename: /usr/bin/cat (12), PID: 17261, TID: 17261
```

It's suggested to use Ring Buffer whenever we need to continously send data to the user space since it avoids extra copy work which comes with PerCpuArray. A major disadvantage of this buffer is when the queue fills itself up some events might be dropped.

## Concluison

PerCpuArray buffer is better for situation where the event needs to be filtered before being sent to user space. However, its resource intensive compared to Ring Buffer which uses *Multi-producer and Single Consumer (MPSC)* to share event data with user mode program. The main disadvantage with Ring Buffer is that some events might be dropped due to queue being long. 

Hopefully, this article contributed with understanding PerCpuArray and Ring Buffer further.