---
title: How to Install Docker on Ubuntu 20.04 LTS ⤵️
date: 2021-02-09T18:52:44Z
status: unlisted
legacy:
  tokens: ['frKPhkrWVq']
lineBreaks: true
---

## Single Line Install

`curl -sSL https://get.docker.com | sh`

## Manual Install

- `sudo apt update` - Update package list
- `sudo apt install apt-transport-https ca-certificates curl software-properties-common` - Install prerequisite software
- `curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -` - Add the GPG key for the official Docker repository
- `sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu focal stable"` - Add the Docker repository to APT sources
- `sudo apt update` - Again, update the package list
- `apt-cache policy docker-ce` - Ensure we're installing from the Docker repo, rather than Debian
- `sudo apt install docker-ce` - Install Docker
- Make docker run automatically on boot: `sudo systemctl enable --now docker`

Finally, you can ensure Docker is up and running with: `sudo systemctl status docker`. It should now be possible to use the `docker` command as normal

---

## Set Permissions

Ideally, you should run containers without root privileges. 

- `sudo groupadd docker`- Create a Docker user group (likely already exists)
- `sudo usermod -aG docker $USER` - Add current user to the docker group
- `newgrp docker` - Update group ID for current user

---

## Optional Docker Utilities

If needed, install: 

#### LazyDocker <small>[github.com/jesseduffield/lazydocker](https://github.com/jesseduffield/lazydocker)</small>
> Terminal interface for managing docker containers and services
- `go get github.com/jesseduffield/lazydocker` (requires [Go to be installed](/self-hosting/install-golang-on-ubuntu))

#### Dozzle <small>[github.com/amir20/dozzle](https://github.com/amir20/dozzle)</small>
> Realtime log viewer for docker containers
- `docker run --name dozzle -d --volume=/var/run/docker.sock:/var/run/docker.sock -p 8093:8080 amir20/dozzle:latest`

#### dockly <small>[github.com/lirantal/dockly](https://github.com/lirantal/dockly)</small>
> Node app for managing Docker from the command line, similar to LazyDocker
- `npm install -g dockly` (requires Node.js's npm installed)

#### Portainer <small>[github.com/portainer/portainer](https://github.com/portainer/portainer)</small>
> Fully featured web application for managing everything Docker
- `docker volume create portainer_data`
- `docker run -d -p 8000:8000 -p 9000:9000 --name=portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce`

#### cAdvisor <small>[github.com/google/cadvisor](https://github.com/google/cadvisor)</small>
> Analyzes resource usage and performance characteristics of running containers, has built in Prometheus exporter
- `docker run --volume=/:/rootfs:ro --volume=/var/run:/var/run:ro --volume=/sys:/sys:ro --volume=/var/lib/docker/:/var/lib/docker:ro --volume=/dev/disk/:/dev/disk:ro --publish=9000:8080 --detach=true --name=cadvisor --privileged  --device=/dev/kmsg gcr.io/cadvisor/cadvisor:$VERSION`

#### Watchtower <small>[github.com/containrrr/watchtower](https://github.com/containrrr/watchtower/)</small>
> Automatic updates of Docker base images
- `docker run -d --name watchtower -v /var/run/docker.sock:/var/run/docker.sock containrrr/watchtower`

<br>

_I typically use LazyDocker, cAdvisor and sometimes Portainer or Dozzle._

<style>
blockquote { margin: 0; padding: 0.3rem; border-radius: 2px; background: #ffffff12; border: none; box-shadow: inset 0px 2px 2px 1px rgb(0 0 0 / 60%), 0 3px 1px rgb(0 0 0 / 10%); }
blockquote ul { margin: 0; padding: 0; list-style: inside circle; }
blockquote p { margin: 0.25rem 0; }
h4 small { font-weight: 300; font-style: italic; }
</style>





