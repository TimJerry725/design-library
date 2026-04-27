# Iris Suite Design Tokens

## Product Palettes

The shared theme supports these `data-product` values: `iris`, `sense`, `energy`, `r-one`, `fleet`, `echo`, and `network`.

For the full product-by-product palette reference, see [Product Colors](./products.md).

| Product | Light Primary | Light Secondary | Light Tertiary | Dark Primary | Dark Secondary | Dark Tertiary |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `iris` | `#28C7B4` | `#00A4B2` | `#009CED` | `#0CFFD2` | `#17FAFF` | `#00BFFF` |
| `sense` | `#AE923E` | `#D3813B` | `#EB5851` | `#F7CF58` | `#F09343` | `#EB5851` |
| `energy` | `#939B34` | `#6A7E40` | `#27883E` | `#FFFF00` | `#9EE333` | `#37DC34` |
| `r-one` | `#E23151` | `#FF4D00` | `#CD8603` | `#E23151` | `#FF4D00` | `#E79703` |
| `fleet` | `#429AE7` | `#DC7D0F` | `#9B2539` | `#429AE7` | `#FF7F0E` | `#9D2237` |
| `echo` | `#7646D7` | `#533EEF` | `#4B9AE0` | `#7645D8` | `#533EEF` | `#53ABF8` |
| `network` | `#1E9731` | `#58A447` | `#4B84E0` | `#32B34F` | `#83DA6F` | `#53ABF8` |

## Backgrounds

Only the base `iris` product has a custom page background in the current token set.

| Product | Light BG | Dark BG |
| :--- | :--- | :--- |
| `iris` | `#EAF4FB` | `#051118` |
| `sense` | `#F5F5F5` | `#000000` |
| `energy` | `#F5F5F5` | `#000000` |
| `r-one` | `#F5F5F5` | `#000000` |
| `fleet` | `#F5F5F5` | `#000000` |
| `echo` | `#F5F5F5` | `#000000` |
| `network` | `#F5F5F5` | `#000000` |

## Interaction Rules

- `brand-gradient` always follows the active product and active theme.
- `nav-active-bg` always uses the selected product's **light-mode primary tint** so the left nav stays consistent when switching themes.

## Shared Semantic Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `success` | `#36B37E` | Success states, healthy generation, online status |
| `warning` | `#FFAB00` | Warning thresholds, reduced output |
| `error` | `#FF5630` | Faults, sync failures, critical alerts |
| `info` | `#0065FF` | Informational UI, telemetry updates |

## Shared Surfaces

| Token | Light | Dark |
| :--- | :--- | :--- |
| `iris-surface` | `#FFFFFF` | `#141414` |
| `iris-border` | `#D9D9D9` | `#303030` |
| `iris-divider` | `#F0F0F0` | `#262626` |

## Typography

- **Primary Heading Font**: `IBM Plex Mono`
- **Secondary Body Font**: `IBM Plex Sans`
- **Global Tokens**: `--font-heading`, `--font-body`, `--font-mono`
- **Heading Classes**: `.iris-h1`, `.iris-h2`, `.iris-h3`, `.iris-h4`, `.iris-h5`, `.iris-h6`
- **Body Classes**: `.iris-lead`, `.iris-body`, `.iris-body-sm`, `.iris-caption`
- **Utility Classes**: `.iris-label`, `.iris-code`

| Class | Font | Size | Typical Use |
| :--- | :--- | :--- | :--- |
| `.iris-h1` | `IBM Plex Mono` | `32px` | Primary page title |
| `.iris-h2` | `IBM Plex Mono` | `28px` | Major section headings |
| `.iris-h3` | `IBM Plex Mono` | `24px` | Card, modal, and panel titles |
| `.iris-h4` | `IBM Plex Mono` | `20px` | Subsection headings |
| `.iris-h5` | `IBM Plex Mono` | `16px` | Compact module headings |
| `.iris-h6` | `IBM Plex Mono` | `14px` | Eyebrow labels and metadata headers |
| `.iris-lead` | `IBM Plex Sans` | Introductory paragraph under a heading |
| `.iris-body` | `IBM Plex Sans` | Standard paragraph copy |
| `.iris-body-sm` | `IBM Plex Sans` | Helper text and compact descriptions |
| `.iris-caption` | `IBM Plex Sans` | Fine print, timestamps, captions |
| `.iris-label` | `IBM Plex Mono` | High-emphasis labels and UI markers |
| `.iris-code` | `IBM Plex Mono` | Token names, code fragments, class chips |

## Spacing

For the full spacing system, utility classes, and 8px product rules, see [Grid System](./grid.md).

- **Base Unit**: `8px`
- **Micro-spacing**: `4px`
- **Global Gutters**: `24px`
