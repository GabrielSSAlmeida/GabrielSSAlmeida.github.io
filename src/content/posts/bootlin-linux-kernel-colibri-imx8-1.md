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

## Bootloader setup

Bootlin's material starts with setting up the environment, cloning the kernel code, and giving a taste of how to use Git. You can follow all these parts as they are. Things start to get exciting for us in the 'Board setup' section, where serial console access and bootloader configurations are introduced.

### Technical documentation

Following the same pattern as Bootlin, I would recommend taking a (brief) look at the technical documentation because it will be our source of information from here on. I was able to adapt all the course steps just by looking at these four documents:

| Link | Use example |
| --- | --- |
| [Colibri iMX8X Datasheet](https://docs.toradex.com/105670-colibri-imx8x-datasheet.pdf) | To check the Colibri's hardware features, available interfaces, and SODIMM pinout. |
| [Aster Carrier Board Datasheet](https://docs.toradex.com/103048-colibri-arm-aster-carrier-board-datasheet.pdf) | To find the carrier board's header pinouts, identify available LEDs, and understand where to connect external devices. |
| [Aster Carrier Board – Altium Design](https://developer.toradex.com/hardware/colibri-som-family/carrier-boards/aster-carrier-board/) | To inspect the carrier board's schematics and PCB layout. Combined with the datasheet, it helps you identify the correct headers and understand how the board's interfaces are connected. |
| [i.MX 8QuadMax Applications Processor Reference Manual (IMX8QMRM)](https://www.nxp.com/webapp/Download?colCode=IMX8QMRM) (registration required) | To find more detailed information about the iMX8QXP's peripherals and hardware, such as the LPUART specifications and registers. |

NOTE: Note that the IMX8QMRM reference manual also applies to the iMX8QXP, which is the processor used on our board.

<details>
<summary>If you cannot use the IMX8QMRM download link above:</summary>

Go to [https://www.nxp.com/products/i.MX8#documentation](https://www.nxp.com/products/i.MX8#documentation) and filter by "i.MX 8QuadMax Applications Processor Reference Manual [IMX8QMRM]".

</details>

Don't worry if you think this is too much information. You don't need to read everything, and I'll point out the important parts when the time comes. For now, just know that these documents exist and are extremely useful.

### Serial communication

If you are using a Colibri iMX8QXP with an Aster Carrier Board like me, the serial debug interface is available through the same X4 connector that powers the board. I used picocom, as Bootlin recommends, and it worked very well. However, unlike in their setup, the serial console will be available at `/dev/ttyUSB0`. For more details, you can check [Toradex - Configuring serial port debug console](https://developer.toradex.com/software/development-resources/configuring-serial-port-debug-console-linuxu-boot/).

### Network setup

Before we start with the bootloader, let me explain my weird network setup. Here at home, I don't have an Ethernet cable long enough to connect my computer to my router, so I've always used Wi-Fi. This started getting complicated at this stage because we need the Colibri board and my host computer to be on the same network, but I couldn't connect the board to my router. To solve this, I connected a short Ethernet cable directly to my computer and set up a static IP address on my notebook:


![Setting up a static IP on my Ubuntu host machine](images/posts/bootlin-linux-kernel-colibri-imx8-1/setting-up-ip.png)

Therefore, from the Colibri's point of view, my host machine always has the IP address 192.168.0.20. We'll configure the board's IP address soon in U-Boot.
