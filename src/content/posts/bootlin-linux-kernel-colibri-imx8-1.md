---
title: "Bootlin Labs on Colibri iMX8 #1: Board Setup"
date: 2026-11-30
description: Set up the documentation, bootloader, kernel, and root filesystem on the Colibri.
tags: [Linux Kernel, Bootlin, Course, Toradex, Colibri iMX8]
series: bootlin-linux-kernel
seriesOrder: 1
cover: public/images/series/cover-image1.jpeg
draft: false
---

Hey everyone :)

That's the beginning of a series of posts that I'm really excited to start. The idea here is to walk you through my entire process of completing Bootlin's "Linux kernel and driver development training" course using the Colibri iMX8QXP on my own. Before getting started, I would like to give you some more context about who I am, why I'm doing this, and how I plan to approach this and future posts.

## Introduction

First things first, who am I to post this kind of content? Well, I'm a Computer Science student who wants to focus on Linux kernel development, and, for me, following a well-known course seemed like a great way to learn as much as possible. For that reason, I chose Bootlin as my source of knowledge, and now I can say it was a pretty good decision. 

My first problem in this process started earlier than I expected: How am I supposed to do the labs without a board supported by Bootlin? The only answer that came to my mind was "use whichever one you have and support it yourself", and that's what I'm doing here. Luckily, the company where I'm doing my internship lent me a Colibri module with an Aster carrier board for my studies (Thanks, Toradex 😊). So, my intention with this series is to help anyone who wants to follow the Bootlin course using a Colibri module.

To finish this long and boring introduction, I just want to set some expectations and share the structure of this series. I don't intend to go through the entire training step by step. If that's what you're looking for, I recommend visiting the [Bootlin website](https://bootlin.com/training/kernel/) and checking out their materials. They're really good. My posts are meant to teach you how to adapt the course to use a Colibri and Aster, focusing on the hardware-specific parts.

Be aware that these posts are a COMPLEMENT to the original training, not a complete course. And if you don't have the same setup I have here, don't worry. I'll share my entire process of getting things working, so you can use it as inspiration and adapt it to whichever board you have available.

> ℹ️ Note   
> I'm not a specialist in this field. If I'm not sure about something, I'll make it clear. I can also make mistakes, and if I do, I would love to discuss them with you on [LinkedIn](https://www.linkedin.com/in/gabriel-almeida-3873a9243/).

> ⚠️ Warning  
> Of course, in this age of AI, I've used AI for some particular things throughout the training. I'll let you know whenever I've used it.

I hope you enjoy this material!