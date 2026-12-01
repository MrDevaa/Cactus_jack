# Cactus — Responsive website

One-page showcase site for ornamental cacti, built with plain HTML, CSS and JavaScript (no build step, no dependencies).

![Preview](preview.png)

## Run it

- Open `index.html` in a browser, **or**
- serve the folder locally: `python -m http.server 8000` then visit <http://localhost:8000>.

## Structure

```
index.html            Semantic markup (header / main / sections / footer)
assets/css/styles.css Mobile-first styles, design tokens in :root
assets/js/main.js     Menu, header blur, active link, scroll reveal, cart counter
assets/img/           Images
```

## Highlights

- **Accessibility**: skip link, labelled icon buttons, `aria-expanded` menu, Escape to close, visible focus, `prefers-reduced-motion` support.
- **Performance**: explicit image dimensions (no layout shift), lazy-loaded images, deferred script, no third-party JS.
- **CSS**: BEM naming, custom properties, fluid typography with `clamp()`, `.is-*` state classes.
- **JS**: `IntersectionObserver` for scroll reveal and active link (replaces ScrollReveal), throttled passive scroll listener.

Original design by [Bedimcode](https://www.youtube.com/@Bedimcode).
