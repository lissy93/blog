---
title: My thoughts on SvelteKit 1.0 💭
date: 2023-02-20T22:16:09Z
status: unlisted
legacy:
  tokens: ['xF7eYzW8yO']
lineBreaks: true
---

Over the Christmas break, I tried out the newly released SvelteKit 1.0

Here are my thoughts... (spoiler - it was totally awesome!)

---

What I built:
I just made a simple blog site. Instead of having a backend, it fetches and aggregates your posts from existing platforms via RSS/Atom feeds.

For reference, source code: [github.com/Lissy93/devolio](https://github.com/Lissy93/devolio)

As it's a blog, the most important things to focus on were:
- SEO: The value of a blog comes from it's content, so SEO is really important. SvelteKit has SSR baked in, it's almost no additional work at all to get it working. Since content is rendered on the server-side first, it means that bots can crawl the site + contents like any traditioanl website.
- Performance: If first paint takes any more than a few hundred ms, bounce rate will increase. With RSS feeds, performacne can be quite hard, because feeds tend to be very large, and are often updated regularly so cache times minimal. Again SvelteKit has some neat tricks to help with this, for example, adding `data-sveltekit-preload-data="hover"` to an `<a>` means that the `load()` function (which fetches fresh data) will be called in the background when the user hovers over the link prior to clicking, giving you a few ms head start

Time taken:
The app to 14 hours to build, which although long for a simple site, was pretty good considering it included upskilling time

---

What was awesome:

I was really impressed about how intuitive Svelte was to work with, and found that SvelteKit handles all the hard work for you.

There's also a lot of really nice extras, which "just work"
- Stores - compared to Redux, and similar implementations on other frameworks, `svelte/store` requires very minimal boilerplate. It was as simple as defining: `export const blogPosts = writable<RssPosts>([]);` then setting: `blogPosts.set(data.posts)` and reading in the UI: `{#each $blogPosts as post}`. And ofc, all data is fully reactive
- Animations - Unlike other framewroks, Svelte has easing and transitions built-in. A simple page transition is as simple as `import { fade } from 'svelte/transition';` then adding `in:fade` on a keyed element. It's also very extendable for more complicated custom animations
- Routing - There's no router config required, the routes are generated based on the file structure in `src/routes` 
- Actions: You're not restricted to Svelte-only ways of working, as you can create custom directives that manipulate the DOM, and then hook them up to elements within Svelte elements with the `use:` attribute. This is useful if you want to do anything which isn't nativity built-into svelte like adding custom event handlers, or interfacing with a third-party vanilla JS library
- Adeperts - Deploying is as simple as installing the adapter for the service you're using (e.g. Netlify, Node, Deno...), and importing it into your svelte.config.js file

... I feel like I'm not even scratching the surface of what Svelte can do here

---

Pain points

Overall, there weren't really any significant issues that I faced, it's worth highlighting some areas which SvelteKit (and Svelte) felt a bit behind on

- Filenames. I personally hate having 10 files all named `+page.svelte` + `+page.ts`, which is the standard and expected for SvelteKit routes
- Debugging. I often found that (compared to the likes of React), error messages weren't all that helpful. It took me a while to get sourcemaps working, and even still sometimes I just a totally random and unrepeatable error thrown by SvelteKit's DOM parser.
- Dev Server. If the app crashes, the entire SvelteKit dev server crashes - which is a bit annoying. Course you use a simple bash script to respawn the process if it exit code is 1
- Lack of Components. Unlike more established frameworks, there aren't hundreds of pre-made components and packages that you can npm install. Personally I didn't have an issue with this, tasks like building a reusable dropdown chip selector was actually very quick and easy with Svelte
- Lack of Examples. Since it's newer, don't expect to be able to find a SO answer for every little task. I just had to break problems down, and rely on the SvelteKit API reference. Even my usual method of grep.app to search for examples on GH wasn't very effective, as SvelteKit's APIs have changed massively since the previous versions
- Reference Docs. Svelte + SvelteKit has some amazing interactive docs, but currently they only seem to cover about 25% of content. And the SvelteKit API reference which you'll undoubtedly come to rely on, isn't the easiest to follow
- Project Management. For such a large framework, there's a very small number of core maintainers. Rich Harris is doing the majority of the work. I submitted a pull request to the Svelte project, and like the hundreds of other open PRs, mine still has not been reviewed.

In summary, the only issues that I had were very minor, and most related to the accessibility of information available, which is something which will certainly improve as adoption increases.

---

I also wrote a sort-of tutorial, on how I built the project, as it really was very simple. [You can find that post here](/code/sveltekit-rss-blog)

I plan on expanding out my little project, and make it into an easy to use developer portfolio and blog site. If you're interested in seeing updates, drop the repo a star at: [github.com/Lissy93/devolio](https://github.com/Lissy93/devolio) ⭐😊
