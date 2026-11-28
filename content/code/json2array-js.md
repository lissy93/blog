---
title: json2array.js
date: 2021-02-15T18:12:25Z
status: unlisted
legacy:
  tokens: ['jEDDusby79']
---
```javascript
/**
 * Copyright Alicia Sykes <https://aliciasykes.com>
 * Licensed under MIT X11: https://git.io/Jew4i
 *
 * Converts a given JSON object into an array
 * Where { key: 'Value' } --> ['key': 'value']
 * @param json - the object to be converted
 */
const json2array = (json) => {
  const result = [];
  const keys = Object.keys(json);
  keys.forEach((key) => {
    result.push({ key, value: json[key] });
  });
  return result;
};
```