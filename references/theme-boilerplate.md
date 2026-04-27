# Theme Boilerplate

Use the shared stylesheet in `assets/css/theme.css` as the source of truth for all product themes.

## Minimal Setup

```html
<html data-product="iris" data-theme="light">
  <head>
    <link rel="stylesheet" href="../assets/css/theme.css">
  </head>
</html>
```

## Supported Products

- `iris`
- `sense`
- `energy`
- `r-one`
- `fleet`
- `echo`
- `network`

## Notes

- `data-theme="light"` uses the light palette for the selected product.
- `data-theme="dark"` uses the dark palette for the selected product.
- The left navigation selected background uses the chosen product's **light primary color tint**, even in dark mode.
