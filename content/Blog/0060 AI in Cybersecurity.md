---
title: "Artifical Intelligence in Cybersecurity"
created: 2026-12-18
modified: 2026-12-18
tags: ["Artifical-Intelligence"]
draft: true
---

## Introduction

I belive that 2026, has been the best year for Artifical Intelligence (AI). I remember everyone talking about Anthropic's upcomming cybersecurity model Mythos, which was capable of exploiting vulnerabilities. This was talked about everywhere, literally everywhere.

Fast forwarding to today, the open source models are at the same level as Mythos, and the world did not end. I see there is a-lot of scarcity and missing out marketing happening in the cybersecurity space. And I decided to create this post to share the way I personally use artifical intelligence.

## Security Incident 

When a security incident occurs on a endpoint/server instead of crafting the query yourself using KQL or XQL. You can instead escalate the work over to your AI agents to retrieve and summarize the log data.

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

Another benefits with AI agents is that we can build a custom workflow where each agent has a specific purpose. Here is an example: 

```mermaid
flowchart LR
    1["Retrival Agent"] --> 2["Investigator Agent"] --> 3["Validator Agent"] --> 4["Summary Agent"]
```

All these different AI agents have different purposes. Instead of validating the data ourselves we can have an agent which validates it for us. And we can also output the security incident summary in a specific way of our preference. This can help us with being more effective at responding to security incident. **Please note that you shouldn't blindly trust the AI models if there are things which seems weird, I recommend checking it out yourself.**

## Researching

```mermaid
flowchart LR
    1["Prompt"] --> 2["Read Output"] --> 3["Cited Sources"] --> 1
```

I found artifical intelligence useful for researching ways to protecting our systems, hardening our systems, and reducing our attack surface. It gave me the capability to research a specific security concept and understand the risks it comes with for our environment. As an example a specific hardening technique will work for *Company A* while it will negatively afffect productivity of *Company B*. 

This is the main advantage we cybersecurity professionals have since we can balance security and productivity. While a AI agents will mainly focus on securing the systems. 

## Learn Basics

```mermaid
flowchart LR
    1["Basics"] --> 2["Research"] --> 3["Proof of Concept (PoC)"]
```

I understand we live in Artifical Intelligence Era (AI Era) where the information can be found within seconds to a minute. However, I believe learning the basics is more crucial than ever. As an example KQL allows us to query data from log analytics workspace, instead of waiting for artifical intelligence to finish with processing our request we can quickly search it up ourselves.

I belive learning the basics is more important than ever since we can always dive deep into a concept which we have basic understanding of. We can't dive into something we don't know the basics of.

## Conclusion

I don't think cybersecurity will ever be replaced by artifical intelligence since the cyber threats are growing every day. And many of the compromise that happens is because of a server with weak credentials, unpatched vulnerabilities, misconfigurations, or human mistake. 

At the end of the day, I think it's important to understand that AI agents are also capable of making the mistakes which we humans make since its trained upon our data.