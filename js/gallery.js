const originalText = "Hover over or focus on an image below to display it here.";
const originalAriaLabel = "No photo selected. Hover over or focus on an image below.";

function upDate(previewPic) {
  console.log("upDate event triggered.");
  console.log("Selected image alt text:", previewPic.alt);
  console.log("Selected image source:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.setAttribute("aria-label", previewPic.alt);
}

function undo() {
  console.log("undo event triggered.");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = originalText;
  imageDiv.setAttribute("aria-label", originalAriaLabel);
}

function addTabFocus() {
  console.log("Page load event triggered. Adding tabindex attributes.");

  const galleryImages = document.querySelectorAll(".preview");

  for (let index = 0; index < galleryImages.length; index += 1) {
    galleryImages[index].setAttribute("tabindex", "0");
    console.log("tabindex added to image " + (index + 1));
  }
}

window.addEventListener("load", addTabFocus);
