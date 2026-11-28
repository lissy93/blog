---
title: "[HOW-TO] Remove all node_modules folders 🗑️"
date: 2020-08-01T20:27:57Z
status: listed
updated: 2021-03-27
legacy:
  id: 16988
  slug: how-to-remove-all-node_modules-folders
---
Node Modules killing your hard drive space? Manually finding and removing is a pain, so here are some simple solutions


### Option #1 - Natively 

From your desired entry point, all you need to do, is run: 

```bash
$ find . -name 'node_modules' -type d -prune -print -exec rm -rf '{}' \;
```
⚠️ *This will <b>delete</b> all nested node_modules directories, and their contents* ⚠️


If you'd first like to list of all `node_modules` within your current directory, you can run:

```bash
$ find . -name "node_modules" -type d -prune -print | xargs du -chs
```

*This'll output the path, and total size of each occurrence of `node_modules`, and finish of by showing to cumulative total size*

---

### Option #2 - NPKill

[NPKill](https://npkill.js.org/) is a simple, yet effective package that finds and removes all node_modules folders within your system.

After installing (with `npm i -g npkill`), just run `npkill` to start the CLI. From there you will be able to see all node_modules directories, along with their size and other meta data. You can then choose to delete them one-by-one, or all instances within certain parameters.

<div style="text-align: center;">
<img
	src="https://npkill.js.org/img/start%20search.gif"
	alt="Gif: Searching for all node_modules"
	style="width: 47%; display: inline-block; border-radius: 10px; box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);"
/>
<img
	src="https://npkill.js.org/img/deleting.gif"
	alt="Gif: Deleting selected, or all node_modules"
	style="width: 47%; display: inline-block; border-radius: 10px; box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);"
/>
</div>

---

## Note for Windows users

The above options are for Unix systems (Linux/ MacOS), if you need to do this natively, try the following commands, (thanks to [Sahil Malik](https://winsmarts.com/delete-all-node-modules-folders-recursively-on-windows-edcc9a9c079e)). 


View which folders will be deleted:
```
FOR /d /r . %d in (node_modules) DO @IF EXIST "%d" echo %d"
```

Initiate the Extermination:
```
FOR /d /r . %d in (node_modules) DO @IF EXIST "%d" rm -rf "%d"
```

---

Done 😀