# Frontend Mentor - Art gallery website solution

This is a solution to the [Art gallery website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/art-gallery-website-yVdrZlxyA). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - Art gallery website solution](#frontend-mentor---art-gallery-website-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [Running it locally](#running-it-locally)
    - [Intentional deviations from Figma design](#intentional-deviations-from-figma-design)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
    - [AI Collaboration](#ai-collaboration)
  - [Author](#author)


## Overview

### The challenge

The design for the art gallery website presents some interesting challenges for implementation in HTML and CSS:

- Images that vary between mobile, tablet and desktop designs
- Irregular layout that should work for all screen sizes as well as those designed
- Heading text or logo that changes from dark to light when it overlays a dark background

### Screenshot

![Desktop home page with photo of visitors viewing a large two-tone painting of an elderly woman](./screenshot.jpg)

### Links

- Challenge URL: https://www.frontendmentor.io/challenges/art-gallery-website-yVdrZlxyA
- Solution URL:  https://github.com/logicalplum/fm-art-gallery-website
- Live Site URL: https://logicalplum.github.io/fm-art-gallery-website

## My process

- Reference Figma design for structure and design parameters
- Generate static HTML, CSS with Eleventy using Liquid template language
- Bundle modern CSS with Lightning CSS (Eleventy module) for broad browser support
- Self-host fonts converted to woff2 format
- Convert images to webp format
- Optimize SVGs with SVGO, combining them into a single SVG sprite
- Use a common container that varies with screen width and matches at design points
- Scale element sizes between breakpoints while matching at design points
- Set breakpoints based on what breaks rather than the given design screen sizes
- Use Claude Code to find problems, design discrepancies and suggest improvements
- Use [Colour Contrast Analyzer (CCA)] to check color contrast compliance with WCAG 2.2 (AA)
- Consider accessibility in implementing focus and hover states.

### Built with

- Semantic HTML5 markup
- CSS3
  - Flexbox
  - Grid
  - Blending
  - Custom Media Queries
- [SVGO](https://svgo.dev/)
- [Eleventy](https://www.11ty.dev/)
- [Liquid](https://liquidjs.com/index.html)
- [Lightning CSS](https://lightningcss.dev/)
- [GitHub Actions](https://docs.github.com/en/actions)

### Running it locally

Build with Node v24.21.0 and NPM 11.19.0.

```sh
npm install
npm serve               # localhost:8080
npm run build           # static output to ./dist/
npm run stylelint       # CSS lint
npm run stylelint:fix   # CSS lint fix
```

To rebuild SVG sprite (done once), update `incoming/svgs/symbols.svg` then run `svgo`:

```sh
npm run optimize:svg    # svgo creates optimized `src/assets/images/symbols.svg`
```

### Intentional deviations from Figma design

- Pulled in elements that Figma placed (marginally) out of the common container.
- Used SVG logo rather than text for all "Modern Art Gallery" instances.
- Used self-hosted "Big Shoulders Display" static fonts, which render differently in browsers than in Figma.
- Using CSS `mix-blend-mode: difference` to invert the "Modern Art Gallery" over the dark background rather than Figma's duplicated white text and mask, the dark background renders `#000` rather than `#151515` and the wordmark light color differs slightly.
- Modified button focus ring to meet WCAG 3.0 contrast requirement. (Gold-500 vs. background is 2.5 or less.)
- A few minor dimension deviations.
- Optional Leaflet map is not implemented.

### What I learned

- **Scaling:** Element sizes can be scaled between breakpoints while matching design sizes by referencing the designed size to viewport width. With this technique, the breakpoints can be less that or equal to the design widths. Here, the breakpoints are at `40rem` and `62rem` and `78rem = 1248px` was chosen as the screen width to stop scaling content. Container width was scaled rather than setting it to full width and scaling padding so that I could constrain contents as a percentage of its width without worrying about padding.
  
```css
/* mobile */
.container {
    --container-width: calc(100vw * 343 / 375);
    --container-cap: calc(40rem * 688 / 768);

    width: min(var(--container-vw), var(--container-cap));
    margin-left: auto;
    margin-right: auto;
}
/* tablet */
@media (min-width: 40rem) {
    .container {
        --container-width: calc(100vw * 688 / 768);
        --container-cap: calc(62rem * 1110 / 1248);
    }
}
/* desktop */
@media (min-width: 62rem) {
    .container {
        --container-width: calc(100vw * 1110 / 1248);
        --container-cap: calc(1rem * 1110 / 16);
    }
}

```

- **Font rendering:** Figma's font rendering engine differs from Chrome's and other browsers, and Figma's typographic setting of `font-feature-settings: 'liga' off, 'clig' off` doesn't help. I matched font weights and sizes to get close then matched line breaks rather than pixels.

- **SVG sprites:** To load SVGs once only, I placed all SVGs in a single file, assigning each a symbol id, then referencing them with `use`:

```html
<h1 class="heading">
    <span class="visually-hidden">Modern Art Gallery</span>
    <svg class="logo" aria-hidden="true">
        <use href="/assets/images/symbols.svg#logo"></use>
    </svg>
</h1>
```

### Continued development

Though CSS source is split into several files, it would be easier to work with if it were broken down further so that each file had a single concern.

Building the SVG sprite here is a manual process, combining individual `.svg` files into a single file, `src/assets/svgs/symbol.svg`, replacing fill colors with `currentColor`, giving each an `id`, the optimizing the result with `svgo`. This process could be scripted.

### Useful resources

- [woff2 | GitHub](https://github.com/google/woff2) - A useful command line tool for converting fonts from `ttf` or other formats to `woff2`.
- [woff2 | Homebrew Formulae](https://formulae.brew.sh/formula/woff2#default) - Google's `woff2` package can be installed with `brew` for macOS.
- [Colour Contrast Analyzer (CCA) | Vispero](https://vispero.com/lp/color-contrast-checker/) - My go-to for checking color contrast.
- [WebP | Google for Developers](https://developers.google.com/speed/webp/) - Google's command line tool for converting images to `webp` format.
- [Liquid reference | Shopify](https://shopify.dev/docs/api/liquid) - Shopify's Liquify reference provides practical guidance.

### AI Collaboration

I used Claude Code to check my work and, when stuck, to help solve problems.  

## Author

- GitHub - [logicalplum](https://github.com/logicalplum)
- Frontend Mentor - [@logicalplum](https://www.frontendmentor.io/profile/logicalplum)
- Website - [John F MacDonald](https://jfmacdonald.com)

[//]: # (Reference links)

[Colour Contrast Analyzer (CCA)]: https://vispero.com/lp/color-contrast-checker/