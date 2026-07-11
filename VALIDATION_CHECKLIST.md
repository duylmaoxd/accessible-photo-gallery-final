# Validation Checklist

## W3C

- [ ] Upload `index.html`.
- [ ] Confirm there are no errors.
- [ ] Confirm the `<title>` exists.
- [ ] Confirm all six images have `alt` attributes.
- [ ] Confirm headings follow `h1` then `h2`.
- [ ] Confirm all IDs are unique.

## WAVE

- [ ] Run WAVE on the hosted page.
- [ ] Check Errors and Contrast Errors.
- [ ] Confirm the skip link works.
- [ ] Confirm all image alternatives are meaningful.
- [ ] Confirm the heading structure is logical.

## aXe

- [ ] Scan the full page.
- [ ] Fix critical and serious issues.
- [ ] Re-run the scan.

## Mouse

- [ ] Hovering over all six images updates the preview.
- [ ] Leaving an image restores the original preview.

## Keyboard

- [ ] Tab reaches all six images.
- [ ] Focus is clearly visible.
- [ ] Focus updates the preview.
- [ ] Blur restores or changes the preview correctly.

## Console

- [ ] The load event message appears.
- [ ] Six tabindex messages appear.
- [ ] `upDate` messages appear.
- [ ] `undo` messages appear.
- [ ] No JavaScript errors appear.
