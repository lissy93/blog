---
title: Hack Gadgets Quick Start Guide
date: 2021-12-08T14:45:05Z
status: unlisted
legacy:
  tokens: ['Ccr9vHt0vV']
lineBreaks: true
---
Tools:
- [WiFi Duck](#wifi-duck)
- [WiFi Deauther](#wifi-deauther)
- [Malduino](#malduino)
- [WiFi Keylogger](#wifi-keylogger)
- [SharkJack](#sharkjack)
- [USB Kali](#kali-usb)

<hr id="wifi-duck" />

## WiFi Duck

Keystroke injection attack platform, via WiFi. Using ESP8266. Built by @spacehuhn.

Quick Start:
1. Insert into test or victim machine's USB port
2. On separate device, enable WiFi, connect to the `wifiduck` SSID, with password `wifiduck`
2. Open browser and navigate to 192.168.4.1
3. Enter DuckyScript or keystrokes, see them immediately executed on victim machine, enjoy ;)

Source code:
https://github.com/spacehuhn/wifiduck

<hr id="wifi-deauther" />

## WiFi Deauther
A ESP8266 WiFi module, flashed with software developed by @Spacehuhn. Allows you to easily monitor nearby WiFi network activity, and send out deauth packages to disconnect clients, or spam the local airspace with random SSIDs.

Quick Start
1. Plug the deauther into a power source, with a MicroUSB cable
2. On a computer or phone, scan for networks and connect to `pwned`, using password `deauther`
3. Open up a web browser and navigate to 192.168.4.1 (or deauth.me)
4. Once on the UI, go to Scan --> SSIDs to populate the list of access points
5. To start an attack go to Attack and select an SSID and type of attack, then press Start

Types of Attack
- Probe: Just fetches useful information
- Beaken: Spams the WiFi airspace with a ton of random SSID's (define them in Settings)
- Death: Disconnects clients which are connected to a given access point

Modifying Settings
- Navigate to the Settings menu, to modify attack options
- Full list of settings: https://github.com/spacehuhn/esp8266_deauther/blob/master/settings.md

Full Docs: https://github.com/spacehuhn/esp8266_deauther/wiki

<hr id="malduino" />

## Malduino
A BadUSB is USB device that a computer recognizes as a keyboard, meaning it is able to input text and commands at lightning speed. Developed by @Seytonic.

Quick Start
1. Find or write a DuckyScript payload (see below)
2. Go to: https://malduino.com/converter/index.html?m=elite and paste the payload text, then download the zip file
3. Extract the zip file to the root of a MicroSD Card, then slot the SD into the Malduino
4. Plug the Maldiono into a computer

Payloads
- Hello World Script: https://malduino.com/wiki/doku.php?id=scripting_howto
- Lots of sample payloads: https://github.com/hak5darren/USB-Rubber-Ducky/wiki/Payloads
- DuckyScript to Malduino Script converter: https://malduino.com/converter/index.html?m=elite
- GUI Payload creator: https://ducktoolkit.com/

<hr id="wifi-keylogger" />

## WiFi Keylogger
A USB man-in-the-middle device, that sits between a keyboard and the computer, and covertly records all keystrokes with no possibility of detection by software. Programmed by @Spacehuhn and built by @Seytonic.

Quick Start:
1. Plug-in
2. On a computer or phone, enable WiFi, and search for networks. Connect to `AIR_xxx`, then navigate to 192.168.4.1
3. You'll immediately see all text being typed via the keylogger, in real-time


Details: https://maltronics.com/collections/wifi-keyloggers
Source Code: https://github.com/spacehuhn/wifi_keylogger

<hr id="sharkjack" />

## SharkJack

Portable network attack tool, for executing network payloads via Ethernet

## Access the SharkJack
1. Switch to Arming Mode (center), and connect to PC via Ethernet
2. Find the IP: Default is `172.16.24.1`, run `ifconfig` to check
3. Login: `ssh root@172.16.24.1`, using password `hak5shark`
4. On first setup, change the default password, run `passwd`

## Navigating the SharkJack
- The active payload is located at: `~/payload/payload.sh`
- Captured loot is stored with the `~/loot/...` directory 
- To save all loot locally, run: `scp -r root@172.16.24.1:/root/loot/* .`
- To upload a new payload, run `scp payload.sh root@172.16.24.1:/root/payload/`

## Conducting an Attack
1. Flip into Attack Mode (fully forward), and wait for LED to go magenta
2. Plug device into victim Ethernet port, watch LED's blink
3. Once LED turns off, unplug device and switch to off

Out-of-the box, the ShakJack comes with an nmap payload, useful for initial network reconnaissance 


<hr id="kali-usb"/>

## Kali Linux Bootable USB

A bootable USB, packaged with easy-to-use tools, used to learn about and protect networks and devices

Quick Start:
1. Power of computer, and insert USB
2. Turn laptop on, and access the boot manager (hold down option key on Mac, or on a PC, press Del, F12, F10)
3. Select USB as boot device
4. Once the log in sceen shows, log in with, Username: root. Password: toor

