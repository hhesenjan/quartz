---
title: "Using Artifical Intelligence in Cybersecurity"
created: 2026-12-19
modified: 2026-12-19
tags: ["Artifical-Intelligence"]
draft: false
---

## Introduction

I belive that 2026 has been the best year for Artifical Intelligence (AI). I remember everyone talking about Anthropic's new upcomming cybersecurity model Mythos, which was capable of discoverying and exploiting vulnerabilities. This was talked about everywhere, literally everywhere.

Fast forwarding to today the open source models are at the same level as Mythos, and ofcourse the world did not end. I See there is a-lot of scarcity and missing out marketing happening in the cybersecurity space. And I decided to create this post to share the way I use artifical intelligence. 

## Security Incident

When a security incident occurs on a endpoint or server instead of crafting the query yourself using KQL or XQL. You can instead escalate the work over to your AI agents to retrieve and summarize the log data.

```mermaid
flowchart LR
    subgraph "AI (5 Minutes)" 
        direction LR
        4["Proces Events"] --"30 Seconds"--> 5["Network Events"] --"30 Seconds"--> 6["File Events"] --"30 Seconds"--> 7["Summary"]
    end
    subgraph "Human (15 Minutes)"
        direction LR
        1["Proces Events"] --"5 Minutes"--> 2["Network Events"] --"5 Minutes"--> 3["File Events"] --"5 Minutes"--> Summary
    end
```

As an example for a person to go through 3 different tables like process events, network events, and file events it will take anywhere from 15 to 20 minutes. With AI agents the data can be retrieved, analyzed, and summarized within 2-5 minutes. 

Another benefit with AI agents is that we can build a custom workflow where each AI agent has a specific task. This can help with reducing the hallucination and improve the output. 

```mermaid
flowchart LR
    1["Retrival Agent"] --> 2["Investigator Agent"] --> 3["Validator Agent"] --> 4["Summary Agent"]
```

All these different AI agents have their own purposes. The *"Retrival Agent"* will retrieve all the data, and the *"Investigator Agent"* will connect the dots together. The *"Validator Agent"* will ensure all the data is correct and the *"Summary Agent"* will output the data in a specific way of our preference. 

This workflow helps with reducing hallucination since each AI agent is assigned a specific task. *Please do not blindly trust the AI models if there are things which seems abnormal check it out yourself*.

## Researching

```mermaid
flowchart LR
    1["Prompt"] --> 2["Read Output"] --> 3["Cited Sources"] --> 1
```

I found artifical intelligence useful while researching for ways to protect our systems, harden our systems, and reducing our attack surface. It allowed me to deep dive into a specific security concept and understand the risks it comes with for our environment. As an example a specific hardening technique will work for *Company A* while it negatively affects *Company B*.

This is the main advantage we cybersecurity professionals have since we can balance security and productivity. While a AI agents will mainly focus on securing the systems. 

## Learn Basics

```mermaid
flowchart LR
    1["Basics"] --> 2["Research"] --> 3["Proof of Concept (PoC)"]
```

In Artifical Intelligence Era (AI Eta), we can find the information within seconds to minutes. However, I believe its more important than ever to learn the basics of your technology stack. As an example there is a performance issue with a server and instead of prompting AI, we should be able to quickly craft a query and search it up ourselves.

We can always deep dive into things we know the basics of but we cannot deep dive into things we don't know anything about.

## Conclusion

There are things where Artifical Intelligence (AI) exceeds at such as going through massive amount of log data and summarizing it. However, one thing it struggles with is balancing security with productivityand that is where cybersecurity professionals are needed. 

We can secure everything but that will lead to **Shadow IT** which introduces new surface which we don't have any control over. So its more important than ever to balance security with productivity.