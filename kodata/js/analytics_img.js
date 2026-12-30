// Get the modal https://www.w3schools.com/howto/howto_css_modal_images.asp
// Click an image to expand it in a modal; the alt text is used as caption.
for (let i = 1; i <= 6; i++) {
  const modal = document.getElementById("modal" + i);
  const img = document.getElementById("img" + i);
  const modalImg = document.getElementById("img0" + i);
  const captionText = document.getElementById("caption" + i);
  img.onclick = function () {
    modal.style.display = "block";
    modalImg.src = this.src;
    captionText.innerHTML = this.alt;
  };

  // When the user clicks on the image inside the modal, close it
  modalImg.onclick = function () {
    modal.style.display = "none";
  };
}

(() => {
  "use strict";
  // Page is loaded
  const objects = document.getElementsByClassName("asyncImage");
  Array.from(objects).map((item) => {
    // Start loading image
    const img = new Image();
    img.src = item.dataset.src;
    // Once image is loaded replace the src of the HTML element
    img.onload = () => {
      item.classList.remove("asyncImage");
      return item.nodeName === "IMG"
        ? (item.src = item.dataset.src)
        : (item.style.backgroundImage = `url(${item.dataset.src})`);
    };
  });
})();
