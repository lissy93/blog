---
title: NTFS Alternate Data Streams
date: 2022-03-28T22:20:51Z
status: unlisted
legacy:
  tokens: ['53cbuJUpzw']
lineBreaks: true
---

Alternate Data Streams are a relatively unknown compatibility feature of NTFS. They enable additional attributes in the form of files to be attached to any file or directory. Since they're not immediately visible, and are notoriously hard to detect if your not actively looking for them, they have known to be used to obfuscate certain data.


### Common Use Cases

Alternate streams are still used by certain Windows processes to store meta data. A common example is `:Zone.Identifier` which is attached to files downloaded from the internet to show where it came from and denote its security risk.


### Security Issues

Alternate data streams are hard to find if your not looking for them. For this reason, they're able to be used by attackers to _hide_ scripts or data waiting to be uploaded.

### Using for Data Protection
Security through obscurity is not security. However if you first encrypt your data, and attach it to a large enough file to not raise suspicion, then this can add an extra step for anyone trying to recover data you'd rather stayed hidden. Note that copying files to a different file system, or uploading them to the internet will remove any attached data streams.


## Usage

The quickest way to get started is to run `[program] [file-name]:[stream-name]`. For example: `notepad hello.txt:message`, will create a new stream named message attached to hello.txt, and open it in notepad. Write your message and save it. To access it again, just run the same command again.

Similarly, to add a file as an ADS, just pipe it into an existing file + stream name. For example: `type my-image.png > hello.txt:secret-pic`, will add my-image.jpg as a stream associated with hello.txt. Then to get the file out again, run `expand hello.txt:secret-pic the-image.png`

You can have as many data streams as you like per file or folder.


#### Finding ADS

If you know what directory to look within, then `dir /r` will show data streams. 

In Powershell you can also run something like this in the root of the directory/ fs your searching:
`gci -recurse | % { gi $_.FullName -stream * } | where stream -ne ':$Data'`

Alternatively, there's specialist software designed for finding these files, such as [Nirsoft AlternateStreamView](https://www.nirsoft.net/utils/alternate_data_streams.html)

Another way of spotting files with larger ADS attached, is the discrepancy between the file size and size on disk.

