---
title: Dashy - A Self-Hosted Home Lab Dashboard 🚀
date: 2021-05-05T10:39:23Z
status: listed
updated: 2021-05-24
legacy:
  id: 25291
  slug: dashy-a-self-hosted-home-lab-dashboard
lineBreaks: true
---

Here's a quick project that I built in order to keep track of locally running services on my home lab. It serves as a landing page, to make it easier to navigate to various apps, without having to remember and type IP addresses or URLs. 

<img src="https://i.ibb.co/LrcpNg9/dashy.png" style="float:right;width:220px;" />

#### Contents

- [Features](#features)
- [Source Code](#code)
- [Live Demo](#demo)
- [Screenshots](#screenshots)
- [Usage Guide](#usage)
- [Similar Apps / Alternatives](#alternatives)
- [Credits](#credits)
- [License](#license)

<hr id="features" />

### Features

- Instant search by name, domain and tags - just start typing
- Full keyboard shortcuts for navigation, searching and launching
- Multiple color themes, with easy method for adding more
- Customizable layout options, and item sizes
- Quickly preview a website, by holding down the Alt key while clicking, to open it in a resizable pop-up modal
- Many options for icons, including full Font-Awesome support and the ability to auto-fetch icon from URLs favicon
- Additional info for each item visible on hover (including opening method icon and description as a tooltip)
- Option for full-screen background image, custom nav-bar links, and custom footer text
- User settings stored in local storage and applied on load
- Encrypted cloud backup and restore feature available
- Easy single-file YAML-based configuration
- Small bundle size, fully responsive UI and PWA makes the app easy to use on any device
- Plus lots more...

<hr id="code" />

### Source Code

Source, on GitHub: [github.com/Lissy93/dashy](https://github.com/Lissy93/dashy)

<hr id="demo" />

### Live Demo

[Demo 1](https://dashy-demo-1.as93.net) ┆ [Demo 2](https://dashy-demo-2.as93.net) ┆ [Demo 3](https://dashy-demo-3.as93.net)

<hr id="screenshots" />

### Screenshots

<img class="screen-recording" src="https://i.ibb.co/L8YbNNc/dashy-demo2.gif" />

<img class="screen-shots" src="https://i.ibb.co/7r2FwL2/dashy-screenshots-grid.png" />

<img src="https://i.ibb.co/M6nyvqW/dashy-options-screen.png" />

<hr id="usage" />

### Usage Guide

> For full setup instructions, see [this post](/self-hosting/dashy-usage-guide), or follow the GitHub readme.

#### Setup
Get the code: `git clone git@github.com:Lissy93/dashy.git` and `cd dashy`
Then install the dependencies: `yarn`

#### Configuring
All settings are specified in `./public/conf.yml`. You can see a full list of options in the [docs](https://github.com/Lissy93/dashy#configuring-), or modify one of [these example configs](https://gist.github.com/Lissy93/000f712a5ce98f212817d20bc16bab10)

#### Deploying
First build the project, with `yarn build`, you can then run `yarn start` to run it. Alternatively use Docker, with `docker run -it -p 8080:80 --rm --name my-dashboard lissy93/dashy`

#### Developing
Running `yarn dev` will build, test, lint then start the development server and watch for changes

<hr id="alternatives" />

### Similar Apps / Alternatives

There are a few self-hosted web apps, that serve a similar purpose to Dashy. Including, but not limited to: [Dashboard](https://github.com/phntxx/dashboard), [Dash Machine](https://github.com/rmountjoy92/DashMachine), [Heimdall](https://github.com/linuxserver/Heimdall), [HomeDash2](https://lamarios.github.io/Homedash2), [Homepage](https://github.com/tomershvueli/homepage), [Homer](https://github.com/bastienwirtz/homer), [Organizr](https://organizr.app/) and [Simple-Dash](https://github.com/kutyla-philipp/simple-dash)

<hr id="credits" />

### Credits

The app makes use of the following components, kudos to their respective authors
- [`vue-select`](https://github.com/sagalbot/vue-select) - Dropdown component by @sagalbot
- [`vue-js-modal`](https://github.com/euvl/vue-js-modal) - Modal component by @euvl
- [`v-tooltip`](https://github.com/Akryum/v-tooltip) - Tooltip component by @Akryum
- [`vue-material-tabs`](https://github.com/jairoblatt/vue-material-tabs) - Tab view component by @jairoblatt
- [`VJsoneditor`](https://github.com/yansenlei/VJsoneditor) - Interactive JSON editor component by @yansenlei
  - Forked from [JsonEditor](https://github.com/josdejong/jsoneditor) by @josdejong

And the app itself is built with [Vue.js](https://github.com/vuejs/vue) <img class="vue-logo" src="https://i.ibb.co/xqKW6h5/vue-logo.png" />

<hr id="license" />

### License

<img class="license" src="https://user-images.githubusercontent.com/1862727/68531648-69ef4200-030c-11ea-8d48-74af7a2d8304.png" />

Licensed under [MIT X11](https://gist.github.com/Lissy93/143d2ee01ccc5c052a17), © Alicia Sykes 2021: https://aliciasykes.com


<style>

.screen-recording, .screen-shots {
	margin: 0 auto;
	border-radius: 4px;
	border: 1px solid #00CCB4;
}
.vue-logo { display: inline !important; height: 1.5rem; margin: 0;}
.license { width: 150px; float: right; margin: 0 !important;}

:scope h4 { margin-bottom: 0; font-size: 1.1rem;}

</style>