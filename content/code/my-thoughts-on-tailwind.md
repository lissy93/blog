---
title: My thoughts on Tailwind 🍃
date: 2024-02-13T12:56:02Z
status: listed
updated: 2024-03-04
legacy:
  id: 49557
  slug: my-thoughts-on-tailwind
---

For a long time I've always been very anti-Tailwind. I don't like how cluttered it makes your markup, or how it abstracts away what's actually happening, or the un-semantic approach it forces you to take.

That said, it does have some very clear benefits. So for my most recent project ([digital-defense.io](https://digital-defense.io/)), I thought I'd give it a second shot.

Here's my thoughts:

### Pros
- 👍 It is actually possible to cover 99% of styling with Tailwind. I was expecting to have to still write my own CSS to cover edge cases, but it really wasn't necessary
- 👍 The built-in colors, dimensions and values really do make a lot of sense, everything is incredibley consistent
- 👍 Some things which take several lines of CSS are just much quicker with Tailwind (like flex / grid layouts, transitions, transformations)
- 👍 For accessibility, the screen-reader-only and forced colour adjustments are really nice
- 👍 The overhead it added (in terms of bundle and load performance) was negligible

### Meh
- 🫱 You're forced to really componetize every small element of your application, to prevent any repetition of classes
- 🫱 Mixing styling with markup doesn't feel right. But nor does duplicating the structure of your markup with SCSS, we just don't have an ideal approach yet.

### Cons
- 👎 Theme switching is hard out the box, as Tailwind doesn't use semantic class names (like primary, secondary, etc). Instead you need to either use a library, or just create your own theme, which consumes Tailwind properties
- 👎 If you need to dynamically apply styles/classes, based on a certain computed value, then the Tailwind classes you're using are tree-shaken out by Vite and won't be applied. Therefore you need to list those classes in your Tailwind config. Bit of a pain, but they do support regex, and it shouldn't be a too common occurrence.
- 👎 The computed vales are a bit cryptic in the dev tools of a production site. This also isn't ideal if your targeting power users, who might want to override colors/styles themselves.
- 👎 There's no two ways around it, whatever fancy VS Code extensions you might have, Tailwind REALLY clutters up your markup. Means you need to be really thoughtful to prevent your HTML from becoming a mess to read

### Thoughts
- 🫴 At the start I needed to reference the docs quite a lot (really great docs site they have), but I picked up the pattern very quickly, as their class identifiers are very intuitive
- 🫴 I think people who start out with Tailwind would be at a huge disadvantage, not fully understanding the CSS fundamentals under the hood. Definetley learn CSS properly first
- 🫴 By the end, I could build components much faster than I could with just CSS. And it was nice to not have to be constantly jumping to style files / style tags. But later on I needed to spend more time componentizing molecules to prevent repetition. Even still, I would say the Tailwind makes development faster overall.
- 🫴 Using a Tailwind based component library (I went with [daisyUI](https://daisyui.com/)) reduces the long list of class names you need for common elements, bringing back a more semantic approach
