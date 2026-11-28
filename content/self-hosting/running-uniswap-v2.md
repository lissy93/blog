---
title: Running Uniswap V2
date: 2020-11-07T13:26:39Z
status: unlisted
legacy:
  tokens: ['cRJ6E5IuF1']
lineBreaks: true
---


## 0. Prerequisites

Before starting, ensure you have the latest version of [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/en/download/) (for [NPM](https://www.npmjs.com/get-npm)) installed.  Optionally install [VS Code](https://code.visualstudio.com/Download) for editing the code, and  [cmder](https://cmder.net/) for an easier alternative to Windows command line.

Restart your system.

---

## 1. Project Setup

Download the Code
`git clone git@github.com:Uniswap/uniswap-v2-subgraph.git`

Navigate into the project directory
` cd uniswap-v2-subgraph`

Install Dependencies
`npm install`

Open the project
`code .`


Open `package.json`, and update the settings to point to your own graph account //TODO

> Note that package.json is the central point for all Node projects. It keeps track of dependencies, includes all scripts and stores meta data.
> For here all you need to know, is that anything under `scripts` is a script, and can be run from the command line, using `npm run [script-name]`- e.g. to run the `create-local` script, you use the `npm run create-local`. And `dependencies` or `devDependencies` are other npm projects that are required for this project to work, running `npm install` will download all dependencies and store them in the `node_modules` directory, in the project root.
> This [tutorial](https://dev.to/easybuoy/understanding-the-package-json-file-3fdg) explains it better, and the Node docs, [here](https://nodejs.dev/learn/the-package-json-guide) list all other properties a package.json can include.

---

## 2. Run the Project

// TODO

---

## 3. Querying the Data

// TODO


---

## Links
[Docs: The Graph](https://thegraph.com/docs/)