const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("closeBtn");

hamburger.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });
});
const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDescription = document.getElementById("lightbox-description");
const closeLightbox = document.querySelector(".close-lightbox");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImg.src = image.src;
        lightboxTitle.textContent = image.dataset.title;
        lightboxDescription.textContent = image.dataset.description;

        document.body.style.overflow = "hidden";
    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    }

});

document.addEventListener("keydown", (e)=>{

    if(e.key === "Escape"){

        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    }

});
if(window.innerWidth > 768){

    const contactCard = document.querySelector(".contact-container");

    contactCard.addEventListener("mousemove", (e) => {

        const rect = contactCard.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
        const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 8;

        contactCard.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.02)`;
    });

    contactCard.addEventListener("mouseleave", () => {
        contactCard.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    });

}