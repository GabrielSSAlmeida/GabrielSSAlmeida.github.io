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

## Initial setup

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


![Setting up a static IP on my Ubuntu host machine](/images/posts/bootlin-linux-kernel-colibri-imx8-1/setting-up-ip.png)

Therefore, from the Colibri's point of view, my host machine always has the IP address 192.168.0.20. We'll configure the board's IP address soon in U-Boot.

## Bootloader

On Toradex hardware, U-Boot already comes pre-installed, so in most cases, you don't need to worry about installing a different bootloader image. If your board is already running a working U-Boot version, you can simply skip the optional update section and continue with the rest of the tutorial. I'll include this step because I wanted to try a different U-Boot version than the one that was already installed on my board.

### TFTP server and network setup

We'll need a TFTP server to transfer files from our host machine to the board in the following sections.

This is very similar to Bootlin's TFTP section, but here we have some additional steps due to my network setup. First, install a TFTP server on your host machine:

```bash
# Host
sudo apt update
sudo apt install --yes tftpd-hpa tftp-hpa
```

Now it's time to open your serial console and enter the U-Boot prompt (see Bootlin's material if you don't know how). In the next steps, we'll set up the board's static IP address and the host machine's IP address:

```bash
# U-Boot
setenv autoload no
setenv ipaddr 192.168.0.25 # A static IP that I chose for my board
setenv serverip 192.168.0.20 # My host PC's IP that we set up earlier
```

### Updating U-Boot (optional)

If you want to follow exactly the same process I did or just use an image version that you're sure will work, you have two possibilities to update your U-Boot:

1. **Build your own U-Boot**

This was my first try, and I just followed the [steps in Toradex's documentation](https://developer.toradex.com/linux-bsp/os-development/build-u-boot-and-linux-kernel-from-source-code/build-u-boot/build-u-boot-for-nxp-imx88x-modules/). I would say it's a great opportunity to understand a bit more about U-Boot, and I recommend it for your studies.

2. **Use a pre-built Toradex image**

You can just use a U-Boot image built by Toradex. I don't know whether you need a specific version, but I guess any Scarthgap version should work here. I used this specific version: [imx-boot](https://artifacts.toradex.com/artifactory/tdxref-oe-prod-frankfurt/scarthgap-7.x.y/release/16/colibri-imx8x/tdx-xwayland/tdx-reference-minimal-image/oedeploy/imx-boot).

Now we need to update your U-Boot with this new image. There are several ways to do this, but the only one I've tested is transferring the new image through a TFTP server.

Copy the U-Boot image to the TFTP server's home directory (in my case, `/srv/tftp/`):

```bash
# Host
sudo cp imx-boot /srv/tftp/
```

Download the new U-Boot image:

```bash
# U-Boot
tftp ${loadaddr} ${serverip}:imx-boot
```

> ⚠️ Warning  
> The following commands write directly to the MMC, overwriting the existing bootloader. Make sure you have selected the correct MMC device and that you really want to replace its current bootloader before proceeding. Writing to the wrong device or using an incorrect image can make your board unable to boot.


Save the new image:

```bash
# U-Boot
setexpr blkcnt ${filesize} + 0x1ff
setexpr blkcnt ${blkcnt} / 0x200
mmc dev 0 1
mmc write ${loadaddr} 0x0 ${blkcnt}
```

Finally, reset the board:

```bash
# U-Boot
reset
```

That finishes our bootloader section, and we're ready to play with the Kernel and the root filesystem!

## Kernel and booting

Bootlin starts this section by compiling the kernel, updating the kernel configurations, setting up the NFS server, and choosing the correct Device Tree Binary for the board. At this point, everything is basically the same, with just a few minor changes. First, we must use the correct device tree for our board. Therefore, I recommend copying `linux/arch/arm64/boot/dts/freescale/imx8qxp-colibri-aster.dtb` to the TFTP server's home directory.

Moreover, the NFS configuration is pretty much the same as Bootlin's. Just be aware that you need to change the board's IP address accordingly. Here is an example of my setup:

```bash
# Host - /etc/exports
/home/<user>/linux-kernel-bootlin-labs/modules/nfsroot 192.168.0.25(rw,no_root_squash,no_subtree_check)
```

### U-Boot arguments

As in the original material, we need to tell the kernel which console to use and that the root filesystem should be mounted over NFS. On the U-Boot prompt, we'll set some arguments to do this, and here we have some distinctions again.

```bash
# U-Boot
setenv bootargs 'console=ttyLP3,115200 root=/dev/nfs nfsroot=192.168.0.20:/home/<user>/linux-kernel-bootlin-labs/modules/nfsroot,nfsvers=3,tcp rw ip=192.168.0.25:::255.255.255.0::eth0'
```

```bash
# U-Boot
saveenv
```

The first and most obvious difference is the Host's and the board's IP addresses that we've already discussed. The second is `console=ttyLP3,115200`, where ttyLP3 is the default UART console for the Colibri iMX8XQP.


<details>
<summary>How did I find out that ttyLP3 is the default one?</summary>

There are probably other ways to reach this conclusion, but I followed this approach: the Aster board uses UART_A as its default UART. In the Aster datasheet, section **3.9.1 – USB to Serial Connector (X4)**, it states that the FTDI FT232RL USB-to-serial converter integrated into the board provides access to the serial debug Full Function UART-A through the USB X4 connector.

So, I just needed to find out which UART corresponded to UART_A. In the Colibri iMX8X datasheet, I found the following information: "For example, the i.MX 8X signal pin on the SODIMM pin 33 has the primary function ADMA.UART3.RX (Colibri standard function UART_A_RXD)."

This is one of those cases I mentioned earlier when talking about using AI. LLMs are really good at searching for information in datasheets, so I strongly recommend using them for this kind of task.

</details>

Downloading `Image.gz` and `imx8qxp-colibri-aster.dtb` follows the same process. I just recommend using the already available `kernel_addr_r` and `fdt_addr_r` variables.

```bash
# U-Boot
tftp ${kernel_addr_r} ${serverip}:Image.gz
tftp ${fdt_addr_r} ${serverip}:imx8qxp-colibri-aster.dtb
booti ${kernel_addr_r} - ${fdt_addr_r}
```

And finally, let's set up the automatic boot process:

```bash
# U-Boot
setenv bootcmd 'tftp ${kernel_addr_r} ${serverip}:Image.gz; tftp ${fdt_addr_r} ${serverip}:imx8qxp-colibri-aster.dtb; echo "Booting my Colibri iMX8XQP from TFTP and NFS"; booti ${kernel_addr_r} - ${fdt_addr_r}'
```

```bash
# U-Boot
saveenv
```

## A quick rootfs fix

If you've followed this post up to this point and tried to boot your board, you've probably noticed that the kernel started, but the root filesystem never showed up. This happens because we need to change the serial console in the rootfs as well. The fix is pretty simple: go to `/home/<user>/linux-kernel-bootlin-labs/modules/nfsroot/etc/inittab` and change just one line to use ttyLP3:

```bash
# Target - /etc/inittab
ttyLP3::respawn:/sbin/getty -L  ttyLP3 115200 vt100 # GENERIC_SERIAL
```

Wow, that's it! We finally have our own compiled Linux kernel running on a Colibri iMX8. I hope you've enjoyed this post, and I'll see you in the next one. Bye :)