# **Ether**

A lightweight library of reusable web components and icons for building consistent, interactive UIs.

## Why I made it
I have yet to find a web components library that's easy to use and isn't super bloated, so I decided to make my own (also as an excuse to learn Lit and other web component things).

# Demo

- A work-in-progress documentation site built using Ether can be found at https://etherui.surge.sh/docs.
- You can also tinker with a demo at the [codepen](https://codepen.io/editor/wraithc0de/pen/01a21f9b-8319-77be-91b0-5e7f0e0874f3).

![screenshot of package working](image.png)

# Getting started

The package has not been published to package providers yet, but will be once complete. In the meantime, use the cdn links.

Load Ether's UI bundle and styles, plus the font stylesheet if you plan to use `<eu-icon>`:

```html
<link rel="stylesheet" href="https://etherui.surge.sh/cdn/ui/ether.min.css">
<script type="module" src="https://etherui.surge.sh/cdn/ui/ether.min.js"></script>

<link rel="stylesheet" href="https://etherui.surge.sh/cdn/icons/ether-icons.min.css">
```

# Components

## Button `<eu-button>`
A customizable button-type element.

| Attribute | Supported Values |
|-----------|------------------|
| `type`    | `primary` (default) `secondary` `ghost` `subtle` `flush` |
| `align`   | `start` `center` (default) `end` `between` |

## Callout `<eu-callout>`
A highlighted box used to draw attention to specific information.

| Attribute | Supported Values |
|-----------|------------------|
| `type`    | `success`, `warning`, `danger`, `note`, `tip` |
| `title`   | Any string. |

| Slot      | Purpose/Usage |
|-----------|---------------|
| default/none | Callout content, supports rich elements as well as plain text.
| `icon` | Used to override the default icon mapped to the specified type. Can be any named icon from Ether Icons. |

## Divider `<eu-divider>`
A visual separator line used to divide content horizontally or vertically.

| Attribute | Supported Values |
|-----------|------------------|
| `orientation` | `horizontal` (default) `vertical` |
| `dashed` | Exclude for solid style. |

| Slot | Purpose/Usage |
|------|---------------|
| default | Must be plain text, displays in center of divider. |

## Icon `<eu-icon>`
Displays an icon by name, for example `<eu-icon>check</eu-icon>`. The icon font stylesheet must also be loaded. See the [icons page](https://etherui.surge.sh/icons/) for currently available icons - I'll make a proper icon browser in the future.

## Loader `<eu-loader>`
Displays a loading spinner. Does not currently support multiple types.

## Segmented Control `<eu-segmented-control>`
A linear set of two or more mutually exclusive options with an active indicator.

| Attribute | Supported Values |
|-----------|------------------|
| `type`    | `monochrome` (default) `primary` |
| `default` | Any existing button value or index. |
| `value`   | Any existing button value or index. Can be read and changed programmatically. |

Its options must be buttons with an optional `value` attribute, supporting names or numbers.

## Toggle `<eu-toggle>`
A binary on/off switch.

# Tokens
Global Ether variables for spacing, colors, and timing.

| Token | Default |
|---|---|
| Colors ||
| `--eu-bg` | `light-dark(#f0f6fa, #050b0f)` |
| `--eu-surface` | `color-mix(in oklch, var(--eu-bg) 80%, var(--eu-text))` |
| `--eu-text` | `light-dark(#080d12, #edf2f7)` |
| `--eu-text-muted` | `color-mix(in oklch, var(--eu-text) 60%, transparent)` |
| `--eu-separation` | `light-dark(#bbbbbb, #333333)` |
| `--eu-primary` | `light-dark(#16486f, #90c3e9)` |
| `--eu-secondary` | `light-dark(#74bbf1, #0e558b)` |
| `--eu-accent` | `light-dark(#0588e6, #199cfa)` |
| `--eu-hover-dir` | `light-dark(#000000, #ffffff)` |
| `--eu-success` | `light-dark(#4ec157, #327631)` |
| `--eu-danger` | `light-dark(#ec5e5e, #bf3b3b)` |
| `--eu-warning` | `light-dark(#d5ac44, #956e09)` |
| Scale & Sizing ||
| `--eu-space-[0-8]` | `[0, 0.125, 0.25, 0.5, 0.75, 1, 1.5, 2, 4]rem` |
| `--eu-size-[sm, md, lg]` | `[1.75, 2.25, 2.75]rem` |
| `--eu-radius-[tiny, sm, md, lg, full]` | `[0.125, 0.25, 0.5, 0.75, 9999]rem` |
| `--eu-text-[tiny, sm, md, normal, lg]` | `[0.5, 0.75, 0.9, 1, 1.2]rem` |
| Utility ||
| `--eu-transition` | `0.2s` |

# Development

## Building

Run these commands from the repository root. Install dependencies once, then
build either package as needed:

```sh
npm install
```

### Icon Package

```sh
npm run build --workspace @ether/icons
```

The generated files are written to `packages/icons/dist/`:

```
packages/icons/dist/
├── css/
│   └── ether-icons.css
├── fonts/
│   ├── ether-icons.woff
│   └── ether-icons.woff2
├── preview/
│   └── index.html
└── ether-icons.json 
```

### UI Package

```sh
npm run build --workspace @ether/ui
```

The generated files are written to `packages/ui/dist/`:

```
packages/ui/dist/
├── styles/
│   ├── index.css
│   └── index.css.map
├── index.js
└── index.js.map
```
