# Iris Suite 8px Grid System

This is the shared spacing system for all Iris Suite products.

Use this system for:

- page padding
- section spacing
- card spacing
- component padding
- vertical rhythm
- margin and gap utilities

## Core Rule

The system is built on an **8px base unit**.

- Standard spacing uses multiples of `8px`
- Micro-adjustments can use `4px`
- Product layouts should stay aligned to this rhythm whenever possible

## Grid Foundation

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--iris-grid-unit` | `8px` | Base spacing unit |
| `--iris-grid-micro` | `4px` | Micro spacing for tight UI moments |
| `--iris-grid-columns` | `12` | Responsive layout column count |
| `--iris-grid-gutter` | `24px` | Standard gutter between columns |

## Spacing Scale

These tokens are available globally in [`assets/css/theme.css`](../assets/css/theme.css).

| Token | Value | Typical Use |
| :--- | :--- | :--- |
| `--iris-space-0` | `0px` | Reset spacing |
| `--iris-space-4` | `4px` | Micro spacing, badge padding, tight chip gaps |
| `--iris-space-8` | `8px` | Inline gaps, compact layout rhythm |
| `--iris-space-16` | `16px` | Small card padding, form control spacing |
| `--iris-space-24` | `24px` | Standard card padding, section gaps |
| `--iris-space-32` | `32px` | Page gutters, larger content spacing |
| `--iris-space-40` | `40px` | Hero support spacing |
| `--iris-space-48` | `48px` | Major section separation |
| `--iris-space-64` | `64px` | Large module spacing |
| `--iris-space-80` | `80px` | Landing page spacing |
| `--iris-space-96` | `96px` | Large hero or page-end spacing |

## Product Usage Rules

### Page Level

- Use `32px` as the default desktop page padding
- Use `24px` for dense dashboards when space is tighter
- Use `20px` to `24px` on small screens if needed

### Section Level

- Use `24px` between related blocks
- Use `32px` between major sections
- Use `48px` only for large page transitions

### Component Level

- Use `16px` or `24px` for card padding
- Use `8px` or `16px` for gaps inside cards
- Use `4px` only for chips, badges, or highly compact controls

### Margin Rule

- Prefer **layout gap** over random margin when working with flex or grid
- Use top/bottom margin utilities only when spacing needs to be applied to standalone elements
- Avoid one-off values like `10px`, `14px`, `18px`, or `22px` unless there is a strong reason

## Utility Classes

The shared theme includes spacing utility classes you can use directly.

### Gap Utilities

| Class | Result |
| :--- | :--- |
| `.iris-gap-0` | `gap: 0` |
| `.iris-gap-4` | `gap: 4px` |
| `.iris-gap-8` | `gap: 8px` |
| `.iris-gap-16` | `gap: 16px` |
| `.iris-gap-24` | `gap: 24px` |
| `.iris-gap-32` | `gap: 32px` |
| `.iris-gap-40` | `gap: 40px` |
| `.iris-gap-48` | `gap: 48px` |
| `.iris-gap-64` | `gap: 64px` |

### Padding Utilities

| Class Pattern | Example | Result |
| :--- | :--- | :--- |
| `.iris-p-*` | `.iris-p-24` | All-side padding |
| `.iris-px-*` | `.iris-px-32` | Left/right padding |
| `.iris-py-*` | `.iris-py-16` | Top/bottom padding |
| `.iris-pt-*` | `.iris-pt-24` | Top padding |
| `.iris-pb-*` | `.iris-pb-24` | Bottom padding |

### Margin Utilities

| Class Pattern | Example | Result |
| :--- | :--- | :--- |
| `.iris-m-*` | `.iris-m-24` | All-side margin |
| `.iris-mx-*` | `.iris-mx-32` | Left/right margin |
| `.iris-my-*` | `.iris-my-16` | Top/bottom margin |
| `.iris-mt-*` | `.iris-mt-32` | Top margin |
| `.iris-mb-*` | `.iris-mb-24` | Bottom margin |
| `.iris-mx-auto` | `.iris-mx-auto` | Center horizontally |

Supported utility values:

- `0`
- `4`
- `8`
- `16`
- `24`
- `32`
- `40`
- `48`
- `64`

## Recommended Product Patterns

### Dashboard

- Page padding: `32px`
- KPI row gap: `24px`
- Card padding: `24px`
- Chart section top margin: `32px`

### Listing Page

- Toolbar bottom spacing: `24px`
- Table cell padding: `16px`
- Filter gap: `8px` or `16px`

### Detail Page

- Header bottom spacing: `24px`
- Two-column content gap: `24px`
- Card padding: `24px`

### Empty State

- Panel padding: `24px`
- Illustration bottom spacing: `32px`
- CTA top spacing: `16px`

## Example

```html
<section class="iris-p-24 iris-mb-32">
  <div class="iris-gap-16" style="display: grid;">
    <h2 class="iris-h3 iris-mb-8">Energy Overview</h2>
    <p class="iris-body-sm">All spacing follows the 8px grid.</p>
  </div>
</section>
```

## Notes

- If a value does not land on the 8px system, check whether `4px` micro spacing solves it first.
- Prefer consistent rhythm over pixel-perfect improvisation.
- Product pages should feel different in color, not chaotic in spacing.
