---
title: "What is Linux eBPF?"
created: 2026-12-24
modified: 2026-12-24
tags: ["Rust", "eBPF"]
draft: false
---

## What is eBPF? 

<image style="display:flex; width: 80%; margin: auto;align-items: center;justify-content: center;" src="0002 What is Linux eBPF.svg"/>

Linux eBPF is a technology that allows a program to run at the kernel mode without modifying any kernel code or loading kernel modules. This is a revolutionary technology since it allows us to build programs to manage and monitor Network Events, Device Events, Syscall Events, Application Events, and etc...

The Linux eBPF is also used to build programs such as *Endpoint Detection & Response (EDR) Systems*. It can also be used to build applications which redirects traffic, blocks traffic, and analyze applications performance.

## Linux eBPF Hooks

Linux eBPF comes with many components which we can hook into for different purposes such as monitoring system calls, internal kernel functions, and much more...

| Hook       | Description                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| XDP        | XDP component allows us to directly attach ourselves to the network interface. It allows us to perform actions for packets such as pass, drop, and redirect.       |
| TC         | Once XDP processes the packet it goes over to TC component which allows us to monitor ingress and outgress packets.                                                |
| tracepoint | Tracepoint component allows us to attach ourselves into predefined hook points. As an example it allows us to monitor syscalls, file events, and much more...      |
| kprobes    | kprobes component comes with the ability to monitor internal functions which aren't part of tracepoint.                                                            |
| fprobes    | fprobes component serves the same purpose as kprobes but the main difference is it attaches itself to internal functions using trampoline hook to reduce overhead. | 
| uprobe     | uprobe component allows us to monitor functions which are inside of user-mode.                                                                                     |
| LSM        | LSM component allows us to evaluate whether a system call or file operation was legitimate or malicious.                                                           |

## Purpose of Linux eBPF

The purpose of Linux eBPF is to provide engineers with the ability to build highly efficient programs without modifying kernel. Additionally, it provides a stable way for engineers to develop tools without crashing the whole system. 

This is possible since the eBPF program runs in a sandboxed environment inside of kernel where if a crash occurs it won't affect the kernel. In Windows, the experience is different as any mistakes to a driver can lead to the whole system crashing.

## Next Steps

I've always been interested in developing a EDR system for Linux in Rust since it will allow me to deepend my understanding about the way process events, file events, and network events are monitored and managed.

This knowledge can be transferred over to anything such as IT, IoT, and OT since most of them are using Linux and building solid systems going into the future is crucial.

## Source

- [What is eBPF?](https://ebpf.io/what-is-ebpf/)
- [eBPF XDP: The Basics and Quick Tutorial](https://www.tigera.io/learn/guides/ebpf/ebpf-xdp/#How-XDP-Works)
- [eBPF Tracepoints, Kprobes, or Fprobes: Which One Should You Choose?](https://labs.iximiuz.com/tutorials/ebpf-tracing-46a570d1)