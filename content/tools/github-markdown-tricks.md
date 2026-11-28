---
title: GitHub Markdown Tricks 🐙
date: 2022-07-01T14:49:16Z
status: listed
updated: 2023-12-16
legacy:
  id: 36402
  slug: github-markdown-tricks
---
> A collection of 20 _things_ you can do with GitHub-flavoured markdown to spice-up your projects readme!

---

### Include Notes and Warnings

```
> [!IMPORTANT]
> This is some important text.

> [!WARNING]
> This is a warning.

> [!NOTE]
> This is just a note.
```

Will render:

<img width="300" src="https://user-images.githubusercontent.com/1862727/180773573-4afb7e3a-b4d1-40c5-8624-dfeacc62b8c1.png" />

Note that this feature is [still in beta](https://github.com/github-community/community/discussions/16925).









---

### Mermaid Diagrams

You can add live diagrams to your documentation, using [Mermaid Syntax](https://mermaid.js.org/). Check [the docs](https://mermaid.js.org/intro/n00b-syntaxReference.html) for syntax, then use the [Live Editor](https://mermaid.live/edit) to build out your diagrams, then embed the code into your readme, where they'll be rendered.

Just add the `mermaid` identifier to the start of your code block. For some examples, see the [mermaid repo](https://github.com/mermaid-js/mermaid#examples).

<a href="https://github.com/mermaid-js/mermaid#examples"><img width="600" src="https://i.ibb.co/tKtD3QK/Screen-Shot-2023-02-24-at-15-20-58.png" /></a>

---

### Embedding Files

You can embed any code, markdown or media file into GitHub markdown, by copying it's permalink, and pasting it into your document. Note that the content must be located in the same repository.

<img width="600" src="https://i.ibb.co/wcg9wxS/Screen-Shot-2023-02-24-at-15-32-27.png" />

---

### Tiny Text

Using the `<sub></sub>` (Subscript) and `<sup></sup>` (superscript) will generate tiny text. But to keep it vertically-centred, you can combine the two with: `<sub><sup>Small Text!</sup></sub>`

<img src="https://i.ibb.co/3Bq6Syz/Screen-Shot-2023-02-24-at-12-50-17.png" width="400" />

---

### Insert Keyboard Keys

Great for visually showing which keys to press, or drawing attention to something ([see example](https://github.com/Lissy93/dashy/blob/master/docs/searching.md#navigating))

```html
<kbd>Key</kbd>
```

<img src="https://i.ibb.co/HG82RJd/Screen-Shot-2023-02-24-at-12-53-43.png" width="400" />

---

### Underlined Text

You probably already know that you can make **bold** text with `**Bold!**`, and _italic_ text with `_Italic!_` (both of which can also be done with the `<b></b>` and `<i></i>` tags) - but you can also have underlined text, using the `<ins></ins>` tag.

```html
<ins>I'm Underlined!</ins>
```

<img src="https://i.ibb.co/VVkGpVh/Screenshot-from-2023-05-10-21-24-43.png" width="600" />

---

### Collapsible Sections

Useful for including long blocks of text (like logs or API response), without clogging up your page ([see example](https://github.com/Lissy93/Lissy93#readme))

```html
<details>
    <summary>Collapsable Title</summary>
    <p>Put Content Here</p>
</details>
```

<img src="https://i.ibb.co/82pn1rX/2023-02-24-12-56-24.gif" width="300" />

Note that to include markdown within the `<p></p>` content block, you must pad it with blank lines, both top and bottom

Want sections to be open by default? Just append the `open` attribute. For example:

```html
<details open><summary><h2>I'm Open</h2></summary>
...
</details>
```

---

### Indentation
Using `<dl>`, `<dt>` and `<dd>` you can create indented paragraphs, with a nicer aphetic. The indented text can wrap multiple lines, while maintaining indentation.

```html
<dl>
  <dt>This is a list</dt>
  <dd>With hanging indentation</dd>
</dl>
```

<img width="400" src="https://i.ibb.co/3S4b6yv/Screen-Shot-2023-02-24-at-15-41-19.png" />

---

### Embedding a Video

You can embed an MP4, simply by including the URL to the raw video in your markdown file ([see example](https://github.com/bjesus/muxile))

<img src="https://i.ibb.co/L8XxmbH/Screen-Shot-2023-02-24-at-13-01-55.png" width="500" />

This doesn't (yet) work with YouTube videos (unless you download and re-upload them). But here's a trick to embed a frame, which will take the user to the video on-click:

```html
<a href="http://www.youtube.com/watch?feature=player_embedded&v=YOUTUBE_VIDEO_ID_HERE" target="_blank">
 <img src="http://img.youtube.com/vi/YOUTUBE_VIDEO_ID_HERE/0.jpg" alt="IMAGE ALT TEXT HERE" width="240" height="180" border="10" />
</a>
```

---

### Centre an image or other content

Make the title, sub-title and / or logo image centred ([see example](https://github.com/Lissy93/dashy#readme))

```html
<p align="center">
  <img width="500" src="---" alt="---">
</p>
```

<a href="https://github.com/lissy93/dotfiles"><img src="https://i.ibb.co/Vmp1DdZ/Screen-Shot-2023-02-24-at-14-51-59.png" width="600" /></a>

---

### Adding Title to Links

You can add a title to a link, which will be displayed when the user hovers over it. This is done by surrounding it in quotes immediately after the URL

```markdown
[DuckDuckGo](https://duckduckgo.com "A great search engine for privacy").
```

---


### GitHub-Specific Emojies

In GitHub flavoured markdown, emojis can be specified by their shortcode (e.g. `:nerd_face:`), [here's a cheatsheet](https://github.com/ikatyang/emoji-cheat-sheet)

But there are also some GitHub-specific emojis, including:
- **Octocat** `:octocat:` → ![octocat](https://github.githubassets.com/images/icons/emoji/octocat.png)
- **Bowtie** `:bowtie:` → ![bowtie](https://github.githubassets.com/images/icons/emoji/bowtie.png)
- **Neck Beard** `:neckbeard:` → ![neckbeard](https://github.githubassets.com/images/icons/emoji/neckbeard.png)
- **Troll Face** `:trollface:` → ![trollface](https://github.githubassets.com/images/icons/emoji/trollface.png)
- **Ship It** `:shipit:` → ![shipit](https://github.githubassets.com/images/icons/emoji/shipit.png)
- **Suspect** `:suspect:` → ![suspect](https://github.githubassets.com/images/icons/emoji/suspect.png)

And a few more...

- `:rage1:` → ![rage1](https://github.githubassets.com/images/icons/emoji/rage1.png) `:rage2:` → ![rage2](https://github.githubassets.com/images/icons/emoji/rage2.png) `:rage3:` → ![rage3](https://github.githubassets.com/images/icons/emoji/rage3.png) `:rage4:` → ![rage4](https://github.githubassets.com/images/icons/emoji/rage4.png) 
- `:hurtrealbad:` → ![hurtrealbad](https://github.githubassets.com/images/icons/emoji/hurtrealbad.png) `:goberserk:` → ![goberserk](https://github.githubassets.com/images/icons/emoji/goberserk.png) `:finnadie:` → ![finnadie](https://github.githubassets.com/images/icons/emoji/finnadie.png) `:feelsgood:` → ![feelsgood](https://github.githubassets.com/images/icons/emoji/feelsgood.png)
- `:atom:` → ![atom](https://github.githubassets.com/images/icons/emoji/atom.png) `:basecamp:` → ![basecamp](https://github.githubassets.com/images/icons/emoji/basecamp.png) `:basecampy:` → ![basecampy](https://github.githubassets.com/images/icons/emoji/basecampy.png) `:electron:` → ![electron](https://github.githubassets.com/images/icons/emoji/electron.png)

---

### Syntax Highlighting in Code Blocks

Code blocks become much easier to read with syntax highlighting. To use this, you must specify the language immediatley after the first <code>```</code>.


<img src="https://i.ibb.co/BzYLYpL/Screen-Shot-2023-02-24-at-13-56-03.png" width="400" />

You can view a full list of supported languages, [here](https://github.com/jincheng9/markdown_supported_languages)


---

### Showing Code Additions (or Deletions)

Set the language type to `diff`, and then precede each line which indicates an addition with `+`, or a `-` if it's a deletion. Note that the sign must be the first character of the line (watch out for white space), and should be followed by at least one blank space/ tab.

<img src="https://i.ibb.co/72rBJVH/Screen-Shot-2023-02-24-at-13-05-43.png" width="400" />

---

### Side-Aligned Images

In a similar way to centering images, you can also right align them, where the text will flow down the left-side. An example of this can be seen in the [tuxi](https://github.com/Bugswriter/tuxi) repo. ([See example](https://github.com/Lissy93/Lissy93))


```
<img src="https://i.ibb.co/sCwYpZ8/general.gif" alt="Video Preview Gif" align="right" width="500px"/>
```

<img width="600" src="https://i.ibb.co/8zvZCc8/Screen-Shot-2023-02-24-at-15-10-21.png" />

---

### Moving Readme

If it bothers you having your `README.md` file cluttering up your projects root directory, then you can place it in `.github/README.md` (along with any other GH stuff or assets). It will still be rendered as normal in your repositories home, but now you've got one less file in your project's base directory. ([see example](https://github.com/Lissy93/go-apod))

---

### Sub-Directory Readmes

You can also place a `README.*` / `readme.*` (see supported extensions below) into any directory of your GitHub repo, and it will be rendered when the user views that folder.

<a align="center" href="https://github.com/Lissy93/dotfiles/tree/master/scripts"><img src="https://i.ibb.co/p233JZq/Screenshot-from-2023-09-22-21-52-35.png" width="800" /></a>

---

### Creating Home Page .md

You can display a short markdown document at the top of your GitHub profile. To do so, just create a public repository with the same name as your GitHub username, and populate it with a non-empty `README.md`. For more info, see the [Profile Readme Docs](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme), or ([see example](https://github.com/Lissy93))

<a align="center" href="https://github.com/lissy93/lissy93"><img src="https://i.ibb.co/BPtg0Pq/Screen-Shot-2023-02-24-at-13-58-27.png" width="800" /></a>

---

### Using other Formats

Markdown isn't the only supported format for rendering readmes and docs on GitHub.


- [Org Mode](https://orgmode.org/) `.org` - Useful for notes, lists, timelines and planning documents
- [reStructuredText](https://docutils.sourceforge.io/rst.html) `.rst` - Primarily used in Python projects, can work with tools like Sphinx for complex docs sites
- [AsciiDoc](https://asciidoc.org/) `.adoc` - Contains semantics and options for modular / reusable content
- [MarkDown](https://commonmark.org/) `.md` - The classic
- Plain text `.txt` - Just monospace plaintext

---


### Merging Cells in Tables

It is possible to merge cells in tables (so that a given cell spans multiple rows or columns), but only if you define your table in HTML (see [example](https://github.com/lowlighter/metrics/blob/master/source/plugins/introduction/README.md)).

This is done by adding the `colspan` or `rowspan` attribute, with the number of cells horizontally or vertically that it should span.

For example:

```html
 <td colspan="2">I take up two columns!</td>
```

You can also set the text align property here too, using `align="center"` to centre text.

<a href="https://github.com/Lissy93/Lissy93/blob/tech-stack-merged-cells/TECH-STACK.md"><img src="https://i.ibb.co/y5cL10p/Screen-Shot-2023-02-24-at-14-40-28.png" width="600" /></a>

---

### Single-Cell Tables
This is a great way to draw attention to an important message

```
| Hello World! |
|-|
```

<img src="https://i.ibb.co/jHk6c9R/Screen-Shot-2023-02-24-at-13-04-00.png" width="300" />

---

### Create Buttons

In GitHub-flavoured markdown, the `<kbd>` tags also make great buttons. for your readme header.

For example:

```
**[<kbd> <br> Install <br> </kbd>][Install]** 
**[<kbd> <br> Quick Start <br> </kbd>][Quick Start]** 
**[<kbd> <br> Configure <br> </kbd>][Configure]** 
**[<kbd> <br> Contribute <br> </kbd>][Contribute]**
```

<a href="https://github.com/lissy93/cyber-defence-presentation"><img src="https://i.ibb.co/f9mbT3D/Screen-Shot-2023-02-24-at-14-47-01.png" width="800" /></a>

---

### Task Lists

You can create tasks lists too, useful for adding into Pull Request templates or showing task progress in readme.

```
A list of things:
- [X] Googley Eyes
- [X] Tesco Clubcard
- [ ] The Elizibeth Line
- [ ] Beans on Toast
- [ ] My Current Account
```

<img src="https://i.ibb.co/vX6GYDT/Screen-Shot-2023-02-24-at-15-50-22.png" width="400" />


---

### References

```
Some text[^myreference] Clicking the here will scroll down to references.

[^myreference]: Here's a reference (include links or something)
```

---

### Including the code quote symbol (`` ` ``) in a code block

Sometimes you may need to use the ` symbol within a code block.

Just wrap the code with double quotes `` `` ``, and ensure there is a space around the quote symbol

https://www.cl.cam.ac.uk/~mgk25/ucs/quotes.html

---

### Further Links

- GitHub Docs: [Working with advanced formatting](https://docs.github.com/en/github/writing-on-github/working-with-advanced-formatting)

<img src="https://media4.giphy.com/media/NytMLKyiaIh6VH9SPm/giphy.gif" width="180" />



<style>
ul li { display: flex; align-items: center; }
ul li img { display: inline; width: 50px; margin-top: 0 !important; margin: 0 1rem; }
ul li strong, ul li code { margin-right: 1rem; }
</style>