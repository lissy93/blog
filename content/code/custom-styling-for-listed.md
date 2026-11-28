---
title: Custom Styling for Listed Blog 💅
date: 2020-10-01T14:29:13Z
status: listed
updated: 2021-05-07
legacy:
  id: 18756
  slug: custom-styling-for-listed-blog
lineBreaks: true
---

Here's [the stylesheet](/code/callisto-listed) that I'm using currently.

This theme is for the new version of Listed. For older versions see [this post](/code/listed-grid-dark-theme)

---

## Colors

<div class="wrapper">
<div class="color-block">
<h3>Main</h3>
<section class="color-pallet">
<div class="color" style="background: #0b1021;">
	<span class="color-name">Background</span>
	<span class="color-code">#0b1021</span>
</div>
<div class="color" style="background: #060913;">
	<span class="color-name">Background Darken</span>
	<span class="color-code">#060913</span>
</div>
<div class="color" style="background: #141b33;">
	<span class="color-name">Background Lighten</span>
	<span class="color-code">#141b33</span>
</div>
<div class="color" style="background: #00CCB4; color: #0b1021;">
	<span class="color-name">Primary</span>
	<span class="color-code">#00CCB4</span>
</div>
<div class="color" style="background: #092935;">
	<span class="color-name">Primary Dark</span>
	<span class="color-code">#092935</span>
</div>
</section>
</div>
<div class="color-block">
<h3>Action Colors</h3>
<section class="color-pallet">
<div class="color" style="background: #04e4f4; color: #0b1021;">
	<span class="color-name">Info</span>
	<span class="color-code">#04e4f4</span>
</div>
<div class="color" style="background: #20e253; color: #0b1021;">
	<span class="color-name">Success</span>
	<span class="color-code">#20e253</span>
</div>
<div class="color" style="background: #f6f000; color: #0b1021;">
	<span class="color-name">Warning</span>
	<span class="color-code">#f6f000</span>
</div>
<div class="color" style="background: #f80363; color: #0b1021;">
	<span class="color-name">Danger</span>
	<span class="color-code">#f80363</span>
</div>
<div class="color" style="background: #272f4d;">
	<span class="color-name">Neutral</span>
	<span class="color-code">#272f4d</span>
</div>
</section>
</div>
<div class="color-block">
<h3>Greyscale</h3>
<section class="color-pallet">
<div class="color" style="background: #ffffff; color: #0b1021;">
	<span class="color-name">Bright White</span>
	<span class="color-code">#ffffff</span>
</div>
<div class="color" style="background: #f0f0f0; color: #0b1021;">
	<span class="color-name">Off-White</span>
	<span class="color-code">#f0f0f0</span>
</div>
<div class="color" style="background: #dcdcdc; color: #0b1021;">
	<span class="color-name">Pale Grey</span>
	<span class="color-code">#dcdcdc</span>
</div>
<div class="color" style="background: #a9a9a9; color: #0b1021;">
	<span class="color-name">Mid-Grey</span>
	<span class="color-code">#a9a9a9</span>
</div>
<div class="color" style="background: #414141;">
	<span class="color-name">Dark Grey</span>
	<span class="color-code">#414141</span>
</div>
<div class="color" style="background: #202020;">
	<span class="color-name">Off-Black</span>
	<span class="color-code">#202020</span>
</div>
<div class="color" style="background: #000000;">
	<span class="color-name">Pitch-Black</span>
	<span class="color-code">#000000</span>
</div>
</section>
</div>
</div>

---

## Typefaces

- **Body**: [Roboto Mono](https://fonts.google.com/specimen/Roboto+Mono)
- **Headings**: [Roboto Slab](https://fonts.google.com/specimen/Roboto+Slab)

---

## Example Screenshots

<div class="screenshot-wrapper">
<img alt="Home Page" src="https://i.ibb.co/Jn4MjxZ/standard-notes-home.png" class="callisto-screenshot"/><img alt="Post Page 1" src="https://i.ibb.co/XYtH4Yh/standard-notes-post1.png" class="callisto-screenshot"/><img alt="Post Page 2" src="https://i.ibb.co/n0VpxgT/standard-notes-post2.png" class="callisto-screenshot"/><img alt="Post Page 3" src="https://i.ibb.co/fFyQ6bZ/standard-notes-post3.png" class="callisto-screenshot"/><img alt="Settings Page" src="https://i.ibb.co/mvTFvP9/standard-notes-settings.png" class="callisto-screenshot"/><img alt="Thank Page" src="https://i.ibb.co/4dBjhNv/standard-notes-thank.png" class="callisto-screenshot"/>
</div>

<style>

div.wrapper {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-evenly;
}

div.color-block {
	margin: 0 0.5rem;
}

section.color-pallet {
	  width: fit-content;
    border: 1px solid #ffffff47;
    border-radius: 2px;
}

section.color-pallet div.color {
	padding: 0.1rem 0.5rem;
  min-width: 275px;
	display: flex;
  flex-wrap: wrap;
	justify-content: space-between;
	font-size: 1rem;
}

section.color-pallet div.color span.color-name {
	font-weight: bold;
}

section.color-pallet div.color span.color-code{
	 font-family: monospace;
}

@media (min-width: 800px) and (max-width: 1250px) {
	section.color-pallet div.color {
		flex-direction: column;
    text-align: center;
		min-width: 200px;
	}
}
@media (max-width: 800px) {
	div.wrapper {
		flex-direction: column;
    align-items: center;
	}
}



img.callisto-screenshot {
		border: 1px solid #ffffffcc !important;
		box-shadow: 2px 4px 3px 2px #00000070;
		margin: 0.25rem 0.5rem !important;
    display: inline-block !important;
		border-radius: 2px !important;
    height: 330px !important;
    width: 47% !important;
}
div.screenshot-wrapper {
		text-align: center;
    background: #092935;
    border-radius: 4px;
    padding: 1rem 0;
}

@media (max-width: 900px) {
	div.screenshot-wrapper { background: none; }
	img.callisto-screenshot { width: 400px !important; height: auto !important; }
}

</style>