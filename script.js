// Hero Image Slider

const hero = document.getElementById("hero");

const images = [
    "images/hero1.jpg",
    "images/hero4.png",  
];

let currentImage = 0;

function changeHeroImage() {

    hero.style.backgroundImage =
        `url('${images[currentImage]}')`;

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }
}

changeHeroImage();

setInterval(changeHeroImage, 50000);


// Mobile Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});