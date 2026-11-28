---
title: How to Reload Prometheus 🔁
date: 2021-03-17T19:32:41Z
status: unlisted
legacy:
  tokens: ['ZOg4pw3J8k']
lineBreaks: true
---
### Option #1 - Prometheus API

Providing you're running Prometheus with the [Lifecycle Management API](https://prometheus.io/docs/prometheus/latest/management_api/) enabled (using `--web.enable-lifecycle` flag), then to restart Prometheus, you can simply just sent a POST request to the `/reload` endpoint. 

For example: `curl -X POST http://localhost:9090/-/reload`
<small>*Depending on your setup, you may need to change localhost to your IP, update the port, or specify authentication headers*</small>

---

### Option #2 - Signal Hang Up

If you don't have the management API enabled, but to have direct access to the box, you can simply just send a SIGHUP command to the Prometheus process.

1. Find the PID of a Prometheus's process: `pgrep prometheus`
2. Reload that process: `kill -HUP [pid]`

---