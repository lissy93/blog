<h1 align="center">📝 Notes</h1>
<p align="center">
  <i>My blog, of notes, guides and snippets</i><br>
  🌐 <b><a href="https://notes.aliciasykes.com">notes.aliciasykes.com</a></b>
</p>
<p align="center">
  <a href="https://notes.aliciasykes.com"><img width="64" src="public/favicon.svg" /></a>
</p>

Every post is a plain file in [`content/`](content), in a folder for its topic.
The rest of the repo is the Astro site that turns them into a blog.

---

### Writing

1. `npm run new -- code "My post title"` creates `content/code/my-post-title.md`, as a draft
2. `npm run dev` shows it at `localhost:4321/code/my-post-title`, with drafts visible
3. Set `status` to `listed` or `unlisted`, then push

A post's folder is its topic, and its file name is its URL, so `content/code/my-post.md` is `/code/my-post`.
The topics, and the order they're shown in, are in [`content/categories.yml`](content/categories.yml).
Posts in `content/uncategorized/` have no topic, and keep their path in there, folders and all.
So `uncategorized/about.md` is `/about`, and `uncategorized/project/notes.md` is `/project/notes`.
Anything starting with `_` is skipped, so `_ideas.md` or a `_drafts/` folder never gets published.

Posts are markdown, which can include HTML, or any of `txt`, `css`, `js`, `ts`, `json`, `yml`,
`toml`, `sh` or `py`. Each one is shown in the site's layout, and the raw file is served without
its frontmatter by adding the extension, like `/code/my-post.md`.

<details>
  <summary><h4>Frontmatter</h4></summary>

| Field          | Default             | What it does                                                              |
| -------------- | ------------------- | ------------------------------------------------------------------------- |
| `title`        | from the file name  | So `my-post.md` is My post                                                |
| `date`         | today, on drafts    | When it was published, which listed and unlisted posts need               |
| `status`       | `draft`             | `listed`, `unlisted` (only reachable by link) or `draft`                  |
| `description`  | the first paragraph | Used in search results, feeds and share cards                             |
| `updated`      |                     | When it last changed meaningfully                                         |
| `tags`         | `[]`                | Lowercase, like `self-hosting`                                            |
| `image`        | a generated card    | Share image URL, with `imageAlt`                                          |
| `canonical`    | its own URL         | For posts that first went up somewhere else                               |
| `aliases`      | `[]`                | Old paths that should redirect here, after a move or rename               |
| `legacy`       |                     | The post's Listed `id`, `slug` and `tokens`, which keep old links working |
| `toc`          | on with 3+ headings | Shows the contents list                                                   |
| `lineBreaks`   | `false`             | Turns every new line into a line break, like Listed did                   |
| `globalStyles` | `false`             | Lets a post's `<style>` reach outside the post                            |
| `syntax`       | from the extension  | Highlighting language for non-markdown posts                              |

A typo or a wrong type fails the build, and names the file.

</details>

---

### Developing

#### Prerequisites

You'll need Node.js 26 (see [`.nvmrc`](.nvmrc)) and Git installed, and optionally Docker.

#### Setup Commands

```
git clone git@github.com:Lissy93/blog.git
cd blog
npm install
npm run dev
```

<details>
  <summary><h4>Project Commands</h4></summary>

- `npm run dev` - Starts the dev server, with hot reload and drafts
- `npm run new -- <topic> "<title>"` - Starts a new draft post
- `npm run vercel` - Updates `vercel.json`, after you change a post's `aliases`
- `npm run build` - Builds the site to `dist/`, along with its search index
- `npm run preview` - Previews the production build locally
- `npm run check` - Type checks with astro check
- `npm run lint` - Checks formatting and linting with Prettier and ESLint
- `npm run format` - Fixes formatting with Prettier
- `npm test` - Checks old URLs still redirect, and the build's links, feeds and raw files (build first)

</details>

---

### Deploying

#### Option 1 - Vercel

Import the repo into Vercel. [`vercel.json`](vercel.json) sets up the build, headers, and a redirect for every old URL.
It's made from the posts by `npm run vercel`, and the tests fail if it's out of date.

#### Option 2 - Docker

Run `docker compose -f docker/compose.yml up -d`, then open `localhost:8080`<br>
Or build it yourself with `docker build -f docker/Dockerfile -t notes .`,
then start it with `docker run -p 8080:8080 notes`

#### Option 3 - Any static host

Run `npm run build`, and upload `dist/`.
It includes a `_redirects` file for Netlify or Cloudflare Pages,
and a page for each old URL that sends you on, for hosts without redirects.

---

### License

The code is licensed under [MIT](LICENSE).<br>

<!-- License + Copyright -->
<p  align="center">
  <i>© <a href="https://aliciasykes.com">Alicia Sykes</a> 2012 - 2026</i><br>
  <i>Licensed under <a href="https://gist.github.com/Lissy93/143d2ee01ccc5c052a17">MIT</a></i><br>
  <a href="https://github.com/lissy93"><img src="https://cdn.as93.net/84m3gc?w=56" /></a><br>
  <sup>Thanks for visiting :)</sup>
</p>

<!-- Dinosaur -->
<!--
                        . - ~ ~ ~ - .
      ..     _      .-~               ~-.
     //|     \ `..~                      `.
    || |      }  }              /       \  \
(\   \\ \~^..'                 |         }  \
 \`.-~  o      /       }       |        /    \
 (__          |       /        |       /      `.
  `- - ~ ~ -._|      /_ - ~ ~ ^|      /- _      `.
              |     /          |     /     ~-.     ~- _
              |_____|          |_____|         ~ - . _ _~_-_
-->
