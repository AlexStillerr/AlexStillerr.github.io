




const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.addEventListener("click", e => {
    if (e.target.hasAttribute("data-nozoom")) return;

    if (e.target.tagName === "IMG" && !e.target.closest("#lightbox")) {
        lightboxImg.src = e.target.src;
        lightbox.style.display = "flex";
    }
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});