---
title: "Diving Into RSYSLOG (Part 2)"
created: 2026-12-12
modified: 2026-12-12
tags: ["Linux", "Azure"]
draft: false
---

## Introduction

In my previous article [[0058 Diving Into RSYSLOG (Part 1).md|Diving Into RSYSLOG (Part 1)]], I went through setting up RSYSLOG on two Linux servers. In this article, I'll be focusing on setting up Logrotate to archive the log data which is received by RSYSLOG. 

You are probably thinking, *"why would I want to backup that crap?"*. The reason we are archiving the log data is because of data retention policies, and it could be needed in worst case senarios.

## What is Logrotate?

```mermaid
flowchart LR
    A["Logrotate Timer"]
    B["Logrotate"]
    C["remote-auth.log"]
    D["remote-auth.log.1.gzip"]

    A --> B --> C --> D
```

Logrotate comes with the capability to archive our log data. This is especially benefical in situations where we are storing massive amount of data inside of our server since it can compress and archive the log data for us. We can also configure Logrotate to run every hour, every 12 hours, or every day.

Lets say a server receives over 100GB of log data every day. Using Logrotate, we can compress the data down to 5GB - 10GB. This is possible because of GZIP since it compresses our data down by 90% to 95%.

## Configuring Logrotate

Logrotate comes defaultly installed on all Linux systems since its widely used for archiving. I'll be archviing the `/var/log/remote-auth.log` since our RSYSLOG instance is writing event data into it. We can create the Logrotate configuration isnide of the following folder:

```bash title="/etc/logrotate.d/rsyslog.conf"
/var/log/remote-auth.log
{
        su root syslog
        daily
        size 10M
        rotate 14
        missingok
        notifempty
        compress
        delaycompress
        sharedscripts
        postrotate
                /usr/lib/rsyslog/rsyslog-rotate
        endscript
}
```

**What is happening inside of the file rsyslog.conf?** We are running a archiving task every day on the file `/var/log/remote-auth.log`. We are also keeping 14 rotation worth of data which should be 14 days worth of data.

**Why are we running the script `rsyslog-rotate`?** Its to notify RSYSLOG that we are rotating the data now. It should close the old file and continue writing to the new file.

## Configuring Logrotate Runtime

The default configuration for Logrotate is to run every day. However, we can create a cron job to archive every hour.

```bash title="Crontab Command"
sudo crontab -e
```

```bash title="Scheduled Task"
*/60 * * * * /usr/sbin/logrotate /etc/logrotate.d/rsyslog.conf
```

This will run our Logrotate configuration every hour. Its recommended to use this method since its the simplest way to ensure the Logrotate is ran every hour.

## Troubleshooting

We can run the following commands to troubleshoot issues with our configuration for Logrotate and to ensure our configurations is operational.

```bash title="Troubleshooting Commands"
# Running a dry-run
sudo logrotate -d /etc/logrotate.d/rsyslog.conf

# Verify the configuration functionality
sudo logrotate -vf /etc/logrotate.d/rsyslog.conf
```

The *Dry Run* will check if our configuration will run. The *Force Run* will check whether the archiving capabilities are working.

## Result

We can now inspect the folder `/var/log` which will consists of our *Delay Compress* and *Compress* functionalities.  

```bash title="Output"
husenjan@ubuntu-01:~$ ls -la /var
...
-rw-r--r--   1 syslog    syslog             1331 Dec 11 17:19 remote-auth.log
-rw-r--r--   1 syslog    syslog            11161 Dec 11 17:15 remote-auth.log.1
-rw-r--r--   1 syslog    syslog             1502 Dec 11 17:09 remote-auth.log.2.gz
...
```

The `remote-auth.log.1` is the *Delay Compress* while the `remote-auth.log.2.gz` is the compressed version. This can grow up to 14 rotation because of our configuration.

## Conclusion

Logrotate is commonly used with RSYSLOG to archive the log data. The purpose with Logrotate is to ensure we are following the organization's data retention policies, and in urgent situations where old data is required.

Hopefully, this article was useful and interesting. I'll continue learning and creating more articles about RSYSLOG.

## See also

- [[0058 Diving Into RSYSLOG (Part 1).md|Diving Into RSYSLOG (Part 1)]]
