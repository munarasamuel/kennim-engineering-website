 // ===============================
// HERO IMAGE SLIDER
// ===============================

const hero = document.getElementById("hero");

const images = [
    "images/hero1.jpg",
    "images/hero4.png"
];

let currentImage = 0;

function changeHeroImage() {

    // Add dark overlay + image
    hero.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${images[currentImage]}')`;

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }
}

// Change image immediately when page loads
changeHeroImage();

// Change image every 5 seconds
setInterval(changeHeroImage, 50000);


// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu after clicking a link
document.querySelectorAll("#nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});