let images = [
    "images/pic1.jpg",
    "images/pic2.jpg",
    "images/pic3.jpg",
    "images/pic4.jpg",
    "images/pic5.jpg"
];
let index = 0;
let slide = document.getElementById("slide");

setInterval(() => { nextImage(); }, 4000);

function nextImage() {
    slide.style.opacity = 0;
    setTimeout(() => {
        index = (index + 1) % images.length;
        slide.src = images[index];
        slide.style.opacity = 1;
    }, 500);
}

function prevImage() {
    slide.style.opacity = 0;
    setTimeout(() => {
        index = (index - 1 + images.length) % images.length;
        slide.src = images[index];
        slide.style.opacity = 1;
    }, 500);
}

function openNav() { document.getElementById("sidebar").style.width = "250px"; }
function closeNav() { document.getElementById("sidebar").style.width = "0"; }
function flipCard(card) {
    card.classList.toggle('flipped');
}
