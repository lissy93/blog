---
title: How to Install GoLang on Ubuntu 20.04 LTS ⤵️
date: 2021-01-31T21:20:15Z
status: unlisted
legacy:
  tokens: ['xyAgKFe7JL']
lineBreaks: true
---

## Method #1 - From Apt Repository

```
sudo apt install golang
```

---

## Method #2 - From the Binaries

1. Download the binaries: `wget https://dl.google.com/go/go1.15.7.linux-amd64.tar.gz`
2. Extract the files local: `sudo tar -C /usr/local -xzf go1.15.7.linux-amd64.tar.gz`
3. Then add the path `sudo vim ~/.profile` with `export PATH=$PATH:/usr/local/go/bin`
4. Finally, verify the installation with `go version`

---

## Method #3 - Via the Snap Store

The snap will install Go along with the compiler, linker and stdlib
Just run `sudo snap install go --classic`

*<small>Note that this method is usually not preferred, due to Snap packages [not respecting](https://mjg59.dreamwidth.org/42320.html) different levels of application trust.<br>Snaps are also slow to load, take up more space, often receive updates later, and don't always play nice with other apps.</small>*

---