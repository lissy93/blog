---
title: Linux commands I forget 🤠
date: 2021-03-13T18:54:35Z
status: unlisted
legacy:
  tokens: ['fnwSednviT']
---
> A compiled list of handy Linux terminal commands that I always end up Googling.

---

### Show size of a file or directory
`du -hs ./dir`

### Show free disk space
`df -h`

### List top directories by size
`du -m --max-depth 1 | sort -rn | head -11`

### Make file executable
`chmod +x ./file` or `chmod 744 ./file`. Use `-R` for recursively updating directories

### Search for a string within a directory
`find dir/ -type f -exec grep -H 'string' {} +`

### Fix the encoding for all files within a directory (with [`dos2unix`](https://www.computerhope.com/unix/dos2unix.htm))
`find ./path -type f -print0 | xargs -0 dos2unix --`

### Create a Symlink
`ln -s "/home/user/destination-path" "/home/user/source-path"`

### List all network ports being used (requires `net-tools` to be installed)
`netstat -lntu`






### Using systemd to start a process / keep it running
- `touch  /etc/systemd/system/[name-of-task].service` - Create a new service file

```
[Unit]
Description=[give it a name]
After=network.target

[Service]
ExecStart=/path/to/script
Restart=on-abort
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
```

### View Logs from a systemctl service
`sudo journalctl -u service-name.service`

### See what command an alias is attached to
`alias [command]` or `type [command]`


## Docker

## List all Docker Containers
`docker container ls –a`


### Enter a Docker Container
`docker exec -it [container-id] bash`


---

## External Services

### Display Public IP
`curl https://ipinfo.io/ip`

### Get the Weather Forecast
`curl wttr.in/London`

`googler`

tldr

&lt;command&gt; | lolcat

cointop