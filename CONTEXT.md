# Final Project Context — Accessible Interactive Photo Gallery

## Project purpose

This project completes the peer-graded assignment **Final Project: Your Own Accessible Photo Gallery**.

It includes:

- Six images with meaningful alternative text.
- Mouse events: `onmouseover` and `onmouseleave`.
- Keyboard events: `onfocus` and `onblur`.
- A page-load listener.
- A JavaScript function named `addTabFocus()`.
- A `for` loop that adds `tabindex="0"` to all six gallery images.
- Visible keyboard focus styles.
- Correct heading order: `h1` followed by `h2`.
- A valid `<title>` element.
- A skip link and an accessible live preview area.

## Project structure

```text
accessible_photo_gallery_final/
├── index.html
├── CONTEXT.md
├── VALIDATION_CHECKLIST.md
├── README.md
├── css/
│   └── gallery.css
├── js/
│   └── gallery.js
└── images/
    ├── mountain.svg
    ├── beach.svg
    ├── forest.svg
    ├── city.svg
    ├── lake.svg
    └── flowers.svg
```

## Required JavaScript

### Update the preview

```javascript
function upDate(previewPic) {
  console.log("upDate event triggered.");

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}
```

### Restore the preview

```javascript
function undo() {
  console.log("undo event triggered.");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent =
    "Hover over or focus on an image below to display it here.";
}
```

### Add keyboard focus automatically

```javascript
function addTabFocus() {
  console.log("Page load event triggered. Adding tabindex attributes.");

  const galleryImages = document.querySelectorAll(".preview");

  for (let index = 0; index < galleryImages.length; index += 1) {
    galleryImages[index].setAttribute("tabindex", "0");
  }
}

window.addEventListener("load", addTabFocus);
```

The assignment sometimes calls this a “tabfocus attribute.” The correct HTML attribute is `tabindex`.

## Events on every image

```html
onmouseover="upDate(this)"
onmouseleave="undo()"
onfocus="upDate(this)"
onblur="undo()"
```

The mouse events were not removed. The focus and blur events reuse the same functions.

## How to run

1. Extract the ZIP file.
2. Open the project folder.
3. Double-click `index.html`.
4. Move the mouse over every image.
5. Press `Tab` repeatedly to test keyboard access.
6. Press `F12` and open the Console tab to check the log messages.

## Expected console messages

When the page loads:

```text
Page load event triggered. Adding tabindex attributes.
tabindex added to image 1
...
tabindex added to image 6
```

When an image is hovered or focused:

```text
upDate event triggered.
Selected image alt text: ...
Selected image source: ...
```

When the mouse leaves or focus moves away:

```text
undo event triggered.
```

## Mouse test

- Hover over each thumbnail.
- Confirm that the large preview changes.
- Confirm that the preview text becomes the image's `alt` text.
- Move the mouse away.
- Confirm that the original text and gray background return.

## Keyboard test

- Press `Tab` until the first image receives focus.
- Confirm that a visible yellow outline appears.
- Confirm that the preview updates.
- Continue pressing `Tab` to reach all six images.
- Confirm that every image can receive focus.

## W3C validation

Use the W3C Markup Validation Service and upload `index.html`.

Check that:

- The document contains a `<title>`.
- Every image contains an `alt` attribute.
- There are no duplicate IDs.
- Heading levels are not skipped.
- Elements are correctly nested.
- There are no validation errors.

Warnings are allowed by the assignment. Fix errors.

## WAVE validation

Run WAVE on the hosted page and review:

- Errors
- Contrast errors
- Alerts
- Heading structure
- Alternative text
- Keyboard focus visibility

This project already includes a skip link, logical headings, descriptive alternatives, visible focus indicators, and an ARIA live preview.

## aXe validation

1. Open the hosted page in Chrome or Edge.
2. Open Developer Tools.
3. Open axe DevTools.
4. Scan the entire page.
5. Fix critical and serious issues.
6. Re-run the scan.

## Four expected peer-review mistakes

1. **An image is missing alternative text.**  
   Add a meaningful `alt` attribute to every image.

2. **The gallery works with a mouse but not with a keyboard.**  
   Add `onfocus="upDate(this)"` and `onblur="undo()"`.

3. **The images cannot receive keyboard focus.**  
   Use a page-load function and a loop to add `tabindex="0"`.

4. **The heading structure skips a level.**  
   Use `h1`, followed by `h2`, rather than `h1` followed by `h3`.

Other possible mistakes include a missing title, broken image paths, no load listener, incorrect function names, or a public link that returns 404.

## Example validator corrections

### Missing title

```html
<title>Accessible Interactive Photo Gallery</title>
```

### Missing alternative text

```html
<img src="images/forest.svg"
     alt="Sunlight passing through tall trees in a green forest">
```

### Incorrect heading order

Incorrect:

```html
<h1>Accessible Photo Gallery</h1>
<h3>Photo collection</h3>
```

Correct:

```html
<h1>Accessible Photo Gallery</h1>
<h2>Photo collection</h2>
```

## Hosting with GitHub Pages

1. Create a GitHub repository.
2. Upload every project file without changing the folder structure.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**.
5. Select `main` and `/root`.
6. Save.
7. Open the generated public URL.
8. Test it in a private browser window.
9. Submit the public Pages URL.

## Final checklist

- [ ] Six images are displayed.
- [ ] Every image has descriptive alt text.
- [ ] Mouse hover updates the preview.
- [ ] Mouse leave restores the preview.
- [ ] Keyboard focus updates the preview.
- [ ] Keyboard blur restores the preview.
- [ ] `addTabFocus()` runs after page load.
- [ ] A loop adds `tabindex="0"` to all six images.
- [ ] Console messages appear.
- [ ] A title is present.
- [ ] Heading levels are logical.
- [ ] W3C reports no errors.
- [ ] WAVE reports no accessibility errors.
- [ ] aXe reports no critical or serious issues.
- [ ] The hosted URL works without a 404 error.
