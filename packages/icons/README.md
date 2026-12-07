# @etherui/icons

Ether Icons is a font-based icon set for use with `<eu-icon>` or with the generated `ei-*` CSS classes.

## Install and load

```sh
npm install @etherui/icons
```

With a bundler that supports CSS imports:

```js
import '@etherui/icons';
```

Or include the stylesheet directly:

```html
<link rel="stylesheet" href="/node_modules/@etherui/icons/dist/css/ether-icons.css">
```

The stylesheet defines the font face and glyph classes. Keep the generated `dist/fonts/` files alongside it so its relative font URLs resolve.

## CDN

```html
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/icons/ether-icons.min.css">
```

## Use with Ether UI

The `@etherui/ui` package registers `<eu-icon>`:

```html
<eu-icon>check</eu-icon>
<eu-button><eu-icon>download</eu-icon> Download</eu-button>
```

The icon name is the element's text content. Icon names are lowercase; use hyphens as shown.

## Available icons

`alert-triangle`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `bell-off`, `bell`, `bookmark`, `calendar`, `camera`, `cart`, `chat`, `check-circle`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `clock`, `copy`, `document-plus`, `document`, `door-open`, `download`, `envelope`, `export`, `eye-off`, `eye`, `file-plus`, `file`, `folder-open`, `folder`, `funnel`, `gear`, `heart`, `home`, `image`, `info-circle`, `isotope-notation`, `layout`, `lightbulb`, `link`, `list-bullet`, `lock`, `magnifying-glass`, `menu-hamburger`, `menu-meatball`, `minus`, `moon-stars`, `moon`, `pause`, `pencil`, `play`, `plus`, `power`, `question-circle`, `refresh`, `share`, `shopping-basket`, `sliders`, `star`, `sun`, `trash`, `tree`, `ui-tree`, `unlock`, `user`, `volume-max`, `volume-mid`, `volume-min`, `volume-mute`, `x-circle`, and `x`.

## Build

Icon sources are SVG files in `packages/icons/src/icons/`. From the repository root, build the font, stylesheet, preview, and name map with:

```sh
npm install
npm run build --workspace @etherui/icons
```

Generated files are written to `packages/icons/dist/`.
