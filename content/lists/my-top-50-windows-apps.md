---
title: My Top 50 Windows Apps 🖥
date: 2021-01-01T21:00:00Z
status: listed
updated: 2022-02-05
legacy:
  id: 21879
  slug: my-top-50-windows-apps
lineBreaks: true
---
![Open Source Apps on Microsoft Windows](https://i.ibb.co/yqQcGGm/windows-open-source-apps-banner.png)

This is my personal reference list of useful software for Microsoft Windows.
Typically I only install what I need, and uninstall software that hasn't been used for a while. Where possible I prefer to run containerized or portable apps. There's nothing installed on my system that isn't on this list.

Before setting anything up, the first task is to disable telemetry, remove pre-installed bloatware and make a few security tweaks. For this I use a series of PowerShell scripts provided by [Privacy.Sexy](https://privacy.sexy/).

<small>Items marked with '❌' are not fully open source, and '💲' indicates either not free, or has premium tier</small>

### Networking
- **[Tor Browser](https://www.torproject.org/)** - For more anonymous browsing + access to the Tor network [![Git][git]][src-tor]
- **[VirtualBox](https://www.virtualbox.org/)** - x86, AMD64, and Intel64 virtual machines [![Git][git]][src-vb]
- **[WinSCP](https://winscp.net/)** - SFTP client and remote access file manager [![GitHub][github]][src-winscp]
- **[qBittorrent](https://www.qbittorrent.org/)** - BitTorrent client [![GitHub][github]][src-qbittorrent]
- **[WireShark](https://www.wireshark.org/)** - Packet analyzer [![GitHub][github]][src-wireshark]
- **[Angry IP Scanner](https://angryip.org/)** - Quickly find IPs within a range, open ports and other info [![GitHub][github]][src-angryip]
- **[NetLimiter](https://www.netlimiter.com/)** - ❌💲 Network traffic monitoring tool with simple firewall functionality
- **[Universal Radio Hacker](https://github.com/jopohl/urh)** - SDR client for investigating wireless protocols [![GitHub][github]][src-uradiohacker]

### General Apps
- **[HWiNFO64](https://www.hwinfo.com/)** - ❌ System info and diagnostics
- **[Process Hacker](https://processhacker.sourceforge.io/)** - Monitor system resources and analyse currently running processes [![GitHub][github]][src-processhacker]
- **[Etcher](https://www.balena.io/etcher/)** - For flashing ISOs onto USB drives with a overly-fancy UI [![GitHub][github]][src-etcher]
- **[ExifCleaner](https://github.com/szTheory/exifcleaner)** -  Tool to easily remove metadata from images and media [![GitHub][github]][src-exifcleaner]
- **[X410](https://x410.dev/)** - ❌💲 Fork of [X.org](https://x.org/) to run Linux GUI apps in Xfce via WSL
- **[LinPhone](https://new.linphone.org/technical-corner/linphone)** - VOIP client for making/ receiving phone calls and SMS messages [![Git][git]][src-linphone]

### Security Utilities
- **[Cryptomator](https://cryptomator.org/)** - Fast file encryption for cloud storage [![GitHub][github]][src-cryptomator]
- **[VeraCrypt](https://www.veracrypt.fr/)** - Strong disk, container and file encryption [![GitHub][github]][src-veracrypt]
- **[KeePassXC](https://keepassxc.org/)** - Password manager for KeePass files [![GitHub][github]][src-keepassxc]
- **[Kleopatra](https://apps.kde.org/en/kleopatra)** - Certificate manager and PGP file encryption suit [![GitHub][github]][src-kleopatra]
- **[WireGuard](https://www.wireguard.com/)** - VPN connection client using WireGuard protocol [![GitHub][github]][src-wireguard]
- **[CalmAV](https://www.clamav.net/)** - Anti-virus scanner (See also, [ClamWin](http://www.clamwin.com/) GUI app) [![Website][website]][src-clamav]
- **[BleachBit](https://www.bleachbit.org/)** - Frees up disk space by deleting unneeded data in the cache and temporary files [![GitHub][github]][src-bleachbit]
- **[Windows Spy Blocker](https://crazymax.dev/WindowsSpyBlocker/)** - Block Microsoft telemetry and data collection and manage application access [![GitHub][github]][src-winspyblocker]
- **[Harden Tools](https://github.com/securitywithoutborders/hardentools)** - Easily turn off undesired or privacy-invasive Windows features [![GitHub][github]][src-hardentools]
- **[WFN](https://github.com/wokhansoft/WFN)** - Firewall notifier to monitor outgoing connections [![GitHub][github]][src-wfn]

### UI Utilities
- **[CopyQ](https://hluk.github.io/CopyQ/)** - Advanced clipboard manager [![GitHub][github]][src-copy-q]
- **[Espanso](https://github.com/federico-terzi/espanso)** - Text expander with powerful matching system (similar to AHK) [![GitHub][github]][src-espanso]
- **[AutoHotKey](https://www.autohotkey.com/)** - Keyboard remapping, macros and automation scripting [![GitHub][github]][src-ahk]
- **[Quick Look](https://pooi.moe/QuickLook/)** - Small utility that lets you quickly preview a file by pressing `Space` [![GitHub][github]][src-quick-look]
- **[EarTrumpet](https://eartrumpet.app/)** - A utility that provides better volume control on a per app basis [![GitHub][github]][src-ear-trumpet]
- **[ColorPicker](https://colorpicker.fr/)** - Minimal but complete color picker [![GitHub][github]][src-color-picker]
- **[Power Toys](https://docs.microsoft.com/en-us/windows/powertoys/)** - Color picker, fancy zones, run dialog, rename utility, shortcuts and more [![GitHub][github]][src-power-toys]
- **[SidebarDiagnostics](https://github.com/ArcadeRenegade/SidebarDiagnostics)** - Customizable desktop widget showing system resource and hardware info [![GitHub][github]][src-sidebar-diagnostics]
- **[Wox](http://www.wox.one/)** - Global search, run commands and execute actions with `Alt` + `Space` [![GitHub][github]][src-wox]
- **[Groupy](https://www.stardock.com/products/groupy/)** ❌- Group multiple windows into browser-like tabs, while preserving Alt + Tab switching

### Creativity
- **[Gimp](https://www.gimp.org/)** - Image and photo editing application [![Git][git]][src-gimp]
- **[DarkTable](https://www.darktable.org/)** - Organize and bulk edit photos (similar to Lightroom) [![GitHub][github]][src-darktable]
- **[InkScape](https://inkscape.org/)** - Digital drawing/ illustration [![Git][git]][src-inkscape]
- **[Audacity](https://www.audacityteam.org/)** - Multi-track audio editor and recording [![GitHub][github]][src-audacity]
- **[OBS Studio](https://obsproject.com/)** - High performance streaming/ broadcasting and recording [![GitHub][github]][src-obs-studio]
- **[VLC Player](https://www.videolan.org/vlc/)** - Multimedia player and play back framework [![GitHub][github]][src-vlc]
- **[Shotcut](https://shotcut.org/)** - Video editing platform [![GitHub][github]][src-shotcut]
- **[HandBrake](https://handbrake.fr/)** - For converting video from any format to a selection of modern codecs [![GitHub][github]][src-handbrake]
- **[Synfig Studio](https://www.synfig.org/)** - 2D animation [![GitHub][github]][src-synfig]
- **[Blender](https://www.blender.org/)** - 3D modelling, rendering and sculpting [![GitHub][github]][src-blender]
- **[Cura](https://ultimaker.com/software/ultimaker-cura)** - 3D Printing software, for slicing models [![GitHub][github]][src-cura]
- **[Dia](https://wiki.gnome.org/Apps/Dia)** - Versatile diagramming tool, useful for UML (similar to MS Visio) [![Git][git]][src-dia]
- **[ShareX](https://getsharex.com/)** - Quick and easy screen recorder [![GitHub][github]][src-share-x]
- **[SmugMug](https://www.smugmug.com/)** ❌💲- Premium photography backup, sync, sharing and publishing service [![GitHub][github]][src-smug-mug]

### Media
- **[FreeTube](https://freetubeapp.io/)** - YouTube client [![GitHub][github]][src-free-tube]
- **[Nuclear](https://nuclear.js.org/)** - Free music streaming & downloads [![GitHub][github]][src-nuclear]
- **[Spotify](https://www.spotify.com/)** ❌- Premium music subscription
- **[Amarok](https://amarok.kde.org/)** - Powerful local music player [![GitHub][github]][src-amarok]
- **[Pocket Casts](https://www.pocketcasts.com/)** ❌- Podcast player
- **[Plex Client](https://www.plex.tv/)** - Client for accessing self-hosted media server
- **[Steam](https://steampowered.com/)** ❌- PC game store

### Productivity
- **[Standard Notes](https://standardnotes.org/)** - Encrypted, synced notes application
- **[Thunderbird](https://www.thunderbird.net/en-US/)** - Email, calendar and contacts client
- **[ProtonMail Bridge](https://protonmail.com/bridge/)** - Allows for ProtonMail to be used with client
- **[Tresorit](https://tresorit.com/)** ❌- Cloud storage sync and backup
- **[1Password](https://1password.com/)** ❌- Cloud-synced, multi-device password manager and auto-fill
- **[Firefox](https://www.mozilla.org/en-GB/firefox/)** - Web browser with containers
- **[Brave Browser](https://brave.com/)** - Chromium-based web browser
- **[Binance](https://www.binance.com/en/support/articles/115002585651)** ❌- Full-screen crypto trading
- **[LibreOffice](https://www.libreoffice.org/)** - Basic Office suit

### Development
- **[VS Code](https://code.visualstudio.com/)** - Customizable code editor, with InteliSense, built-in compilers, git and plugins
- **[Cmder](https://cmder.net/)** - Better console emulator for Windows, with Tmux-like features, great for SSH sessions
- **[PostMan](https://www.postman.com/)** - For testing and developing API endpoints
- **[Android Studio](https://developer.android.com/studio/)** - For native Android development with Java/ Kotlin
- **[Arduino IDE](https://www.arduino.cc/en/Main.Software)** - Compile and upload for IoT devices
- **[Processing](https://processing.org/)** - IDE and compiler for creative coding with the Processing language
- **[DB Browser for SQLite](https://sqlitebrowser.org/)** - Create, design, and edit database files for SQLite
- **[RunJS](https://github.com/lukehaas/RunJS)** - Real-time JavaScript playground, useful for writing quick scripts
- **[Docker Desktop](https://www.docker.com/products/docker-desktop)** - Easy way to containerize applications
- **[Notepad++](https://notepad-plus-plus.org/)** - Lightweight text editor with syntax highlighting
- **[Zap](https://www.zaproxy.org/)** - Web app security analyzer
- **[Vega](https://subgraph.com/vega/index.en.html)** - Automated security testing to find XXS, SQL injection and other issues
- **[Git](https://git-scm.com/)** - Version control system

### Device-Specific
- **[YubiKey Manager](https://www.yubico.com/products/services-software/download/yubikey-manager/)** - Configuring YubeKey devices
- **[OnlyKey](https://onlykey.io/)** - For configuring the OnlyKey with PGP, SSH, Passwords, 2FA, Crypto and secure data
- **[StreamDeck](https://www.elgato.com/en/gaming/stream-deck)** - Setting up macros on the StreamDeck
- **[Razer Synapse](https://www.razer.com/)** ❌- Customize the RGB for Razer products
- **[SoundBlaster Audigy FX](https://us.creative.com/p/sound-blaster/sound-blaster-audigy-fx)** ❌- Drivers and audio level customization for sound card
- **[AMD Radeon Settings](https://www.amd.com/en/support)** ❌- Drivers for customizing graphics card for different tasks
- **[Chameleon](https://github.com/emsec/ChameleonMini)** - For programming the ChameleonMini NFC / RFID contactless smartcard emulator 
- **[Ledger Live](https://www.ledger.com/ledger-live)** ❌ - App for managing assets stored on Ledger Hardware Wallet [![GitHub][github]][src-ledger-live]

---

## Installation

On new installs, [Microsoft's Package Manager](https://docs.microsoft.com/en-us/windows/package-manager/winget/) can be useful for quickly installing required software.

See also, my [Winstall Collection](https://winstall.app/packs/xXFsNYmbT) of the above apps.


<details>
	<summary class="expandable">Example <code>winget</code> Script</summary>
<p>
<pre><code>
winget install --id=Lexikos.AutoHotkey -e
winget install --id=REALiX.HWiNFO -e
winget install --id=GNURadio.GNURadio -e
winget install --id=Balena.Etcher -e
winget install --id=WiresharkFoundation.Wireshark -e
winget install --id=Mozilla.Firefox -e
winget install --id=angryziber.AngryIPScanner -e
winget install --id=Microsoft.PowerToys -e
winget install --id=Docker.DockerDesktop -e
winget install --id=Oracle.VirtualBox -e
winget install --id=WinSCP.WinSCP -e
winget install --id=qBittorrent.qBittorrent -e
winget install --id=Cryptomator.Cryptomator -e
winget install --id=Keybase.Keybase -e
winget install --id=KeePassXCTeam.KeePassXC -e
winget install --id=StandardNotes.StandardNotes -e
winget install --id=Mozilla.Thunderbird -e
winget install --id=ProtonTechnologies.ProtonMailBridge -e
winget install --id=AgileBits.1Password -e
winget install --id=BraveSoftware.BraveBrowser -e
winget install --id=thehandbraketeam.handbrake -e
winget install --id=LibreOffice.LibreOffice -e
winget install --id=GIMP.GIMP -e
winget install --id=Inkscape.Inkscape -e
winget install --id=darktable.darktable -e
winget install --id=Audacity.Audacity -e
winget install --id=OBSProject.OBSStudio -e
winget install --id=VideoLAN.VLC -e
winget install --id=Meltytech.Shotcut -e
winget install --id=BlenderFoundation.Blender -e
winget install --id=Ultimaker.Cura -e
winget install --id=Spotify.Spotify -e
winget install --id=Valve.Steam -e
winget install --id=Postman.Postman -e
winget install --id=Arduino.Arduino -e
winget install --id=SQLiteBrowser.SQLiteBrowser -e
winget install --id=Notepad++.Notepad++ -e
winget install --id=elgato.streamdeck -e
</code></pre>
</p>
</details>

<br>

**Note**: It's very important to always carefully check the URL for each download before proceeding. Only install applications from their official source. 

[git]: https://i.ibb.co/1z1PPKK/Git.png
[github]: https://i.ibb.co/hWcSmVN/Github-logo.png
[website]: https://i.ibb.co/Xjqpn77/Website-icon.png

[src-tor]: https://gitlab.torproject.org/tpo
[src-vb]: https://www.virtualbox.org/wiki/Source_code_organization
[src-winscp]: https://github.com/winscp/winscp
[src-qbittorrent]: https://github.com/qbittorrent/qBittorrent
[src-processhacker]: https://github.com/processhacker/processhacker
[src-wireshark]: https://github.com/wireshark/wireshark
[src-angryip]: https://github.com/angryip/ipscan
[src-etcher]: https://github.com/balena-io/etcher
[src-uradiohacker]: https://github.com/jopohl/urh
[src-exifcleaner]: https://github.com/szTheory/exifcleaner
[src-linphone]: https://gitlab.linphone.org/BC/public/linphone-desktop

[src-cryptomator]: https://github.com/cryptomator/cryptomator
[src-veracrypt]: https://github.com/veracrypt/VeraCrypt
[src-keepassxc]: https://github.com/keepassxreboot/keepassxc
[src-kleopatra]: https://github.com/KDE/kleopatra
[src-wireguard]: https://github.com/WireGuard
[src-clamav]: https://www.clamav.net/downloads#sourcecode
[src-bleachbit]: https://github.com/bleachbit/bleachbit
[src-winspyblocker]: https://github.com/crazy-max/WindowsSpyBlocker
[src-hardentools]: https://github.com/securitywithoutborders/hardentools
[src-wfn]: https://github.com/wokhansoft/WFN

[src-copy-q]: https://github.com/hluk/CopyQ
[src-espanso]: https://github.com/federico-terzi/espanso
[src-ahk]: https://github.com/Lexikos/AutoHotkey_L
[src-quick-look]: https://github.com/QL-Win/QuickLook
[src-ear-trumpet]: https://github.com/File-New-Project/EarTrumpet
[src-color-picker]: https://github.com/Toinane/colorpicker
[src-power-toys]: https://github.com/microsoft/PowerToys
[src-sidebar-diagnostics]: https://github.com/ArcadeRenegade/SidebarDiagnostics
[src-wox]: https://github.com/Wox-launcher/Wox

[src-gimp]: https://gitlab.gnome.org/GNOME/gimp
[src-darktable]: https://github.com/darktable-org/darktable
[src-inkscape]: https://gitlab.com/inkscape/inkscape
[src-audacity]: https://github.com/audacity/audacity
[src-obs-studio]: https://github.com/obsproject/obs-studio
[src-vlc]: https://github.com/videolan/vlc
[src-shotcut]: https://github.com/mltframework/shotcut
[src-handbrake]: https://github.com/HandBrake/HandBrake
[src-synfig]: https://github.com/synfig/synfig
[src-blender]: https://github.com/blender/blender
[src-cura]: https://github.com/Ultimaker/Cura
[src-dia]: https://gitlab.gnome.org/GNOME/dia
[src-share-x]: https://github.com/ShareX/ShareX
[src-smug-mug]: https://github.com/smugmug

[src-free-tube]: https://github.com/FreeTubeApp/FreeTube
[src-nuclear]: https://github.com/nukeop/nuclear
[src-amarok]: https://github.com/KDE/amarok

[src-ledger-live]: https://github.com/LedgerHQ/ledger-live-desktop

<style>
ul li { font-size: 1.1rem; }
img[alt=GitHub],img[alt=Git],img[alt=Website] { width: 24px; display: inline !important; margin: 0 2px !important; background: #70ffee; padding: 3px; border-radius: 16px; float: right; }
a:hover img[alt=GitHub],a:hover img[alt=Git],a:hover img[alt=Website] { background: #00ccb4 !important; border: 2px ​solid #9660e !important; }
summary.expandable { cursor: pointer; border: 2px solid #00ccb4; width: fit-content; padding: 0.25rem 0.5rem; border-radius: 12px; }
summary.expandable:hover { background: #00ccb4; color: #060913; font-weight: bold; }
</style>
