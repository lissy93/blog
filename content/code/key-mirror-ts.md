---
title: key-mirror.ts 🪞
date: 2020-07-23T17:31:03Z
status: listed
updated: 2021-03-27
legacy:
  id: 16769
  slug: key-mirror-ts
---

**A quick function to construct an enumeration which has keys the same as their value**

This used to be part of React, but since it's now been removed (See commit: [#56f5115](https://git.io/fjdWw)), and some older packages throw an error without it, I've updated it, and uploading in case anyone else needs it while working with older React packages. A copy of React's original, JavaScript version can be found [here](https://gist.github.com/Lissy93/acf635701bf5812431ec07d67d798095#file-react-key-mirror-js).

```typescript
/**
 * (C) Alicia Sykes <https://aliciasykes.com>
 * Licensed under MIT X11: https://git.io/Jew4i
 *
 * Constructs an enumeration with keys equal to their value.
 * @param {object} obj
 * @return {object}
 */
export function keyMirror(originObj: object) {
  if (typeof originObj !== 'object')
    throw new Error('keMirror(...): Argument must be an object');
  const obj: any = {};
  for (const key in originObj) {
    if (originObj.hasOwnProperty(key)) obj[key] = key;
  }
  return obj
}
```