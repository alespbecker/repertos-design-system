# RepertOS design handbook

## Foundations

Keep the song, readiness and next action visible. Use charcoal and porcelain surfaces, indigo in light mode and periwinkle in dark mode. Use semantic tokens for text, controls, focus and status. Reserve one primary action per group. Use the system font for interface text and monospace for chords, elapsed time and BPM. Adopt a 4 px spacing rhythm, 8 px control radius and 12 px panel radius. Use a single reading column at narrow widths; place supplementary panels alongside only when both stay readable.

[Foundations and typography scale](01-fundamentos.md) · [Tokens](../tokens/repertos.tokens.json) · [Contrast pairs](../tokens/contrast.md)

## Components and accessibility

Use native controls with persistent names, visible focus and explicit state. Provide 44 px touch targets as the product default. In song tabs, move with arrows, jump with Home/End and select with Enter/Space in manual-activation mode. Associate tabs and panels programmatically. Make seeking and reordering possible without dragging. Preserve drafts after errors. Treat WCAG 2.2 AA as the product target. Test both themes, forced colors, reduced motion, keyboard, screen readers, 320 CSS px and text enlargement on each dependent flow.

[Components](02-componentes.md) · [Acceptance and maintenance](05-qualidade.md)

## User journeys and learning

Guide people from import through preparation, review and practice. Reveal options when relevant, provide honest progress, link each repair to the right screen and show sharing scope before issuing a link. Use first playable or reviewable material as the activation event. Measure step completion and time to first practice using approved aggregated instrumentation. Explain stems as separated tracks on first use. Let people adjust playback rate and repeat a section. Localize instructions, date and numeric formats without changing song titles.

[Journey and content reference](03-jornadas.md)

## Iconography

Use the 24 px master for regular icons, the optically redrawn 16 px variant where supplied, and separately sized touch targets. Use currentColor, familiar transport shapes, and text next to unusual or high-impact actions. Give icon-only buttons an accessible name. Pair color and shape with a text status.

[Icon guide](04-iconografia.md) · [Bilingual inventory](../icons/catalog.json)

## Visual identity

Write RepertOS with uppercase R, O and S. Use the music-stand symbol and vector wordmark as supplied. Keep a quarter of the artwork box height as external clear space. Use the light or dark signature on a uniform background, or the monochrome version on light paper. Minimum wordmark width is 112 px on screen or 28 mm in print. Use the mark at 20 px or larger and the solid app icon at 24 px or larger. Preserve aspect ratio, color, placement and readable contrast.

[Visual Identity Manual and master artwork](../brand/README.md)
