// --- 1. FITUR EXPERT: CUSTOM MEDIA CONTROLLER ---
const btnVideo = document.getElementById("btn-video");
const btnAudio = document.getElementById("btn-audio");
const mainVideo = document.getElementById("mainVideo");
const myAudio = document.getElementById("myAudio");

// Tombol untuk Play/Pause Video
btnVideo.addEventListener("click", () => {
    if (mainVideo.paused) {
        mainVideo.play();
        btnVideo.innerText = "PAUSE VIDEO STREAM"; // Teks berubah saat play
        btnVideo.style.boxShadow = "0 0 30px #ff0055"; // Efek nyala merah saat play
        btnVideo.style.borderColor = "#ff0055";
    } else {
        mainVideo.pause();
        btnVideo.innerText = "RESUME VIDEO STREAM"; // Teks berubah saat pause
        btnVideo.style.boxShadow = "0 0 10px #00d2ff"; // Kembali biru
        btnVideo.style.borderColor = "#00d2ff";
    }
});

// Tombol untuk Play/Pause Audio
btnAudio.addEventListener("click", () => {
    if (myAudio.paused) {
        myAudio.play();
        btnAudio.innerText = "PAUSE AUDIO FREQUENCY";
        btnAudio.style.boxShadow = "0 0 30px #9d00ff"; // Efek nyala ungu saat play
        btnAudio.style.borderColor = "#9d00ff";
    } else {
        myAudio.pause();
        btnAudio.innerText = "RESUME AUDIO FREQUENCY";
        btnAudio.style.boxShadow = "0 0 10px #00d2ff";
        btnAudio.style.borderColor = "#00d2ff";
    }
});

// Alert saat video pertama kali diputar (Memenuhi syarat praktikum)
mainVideo.addEventListener('play', () => {
    console.log("▶ Analyzing video data stream... Visualizer Active.");
});


// --- 2. FITUR HOLOGRAPHIC IMAGE SLIDER ---
const images = ["300.jfif", "misellia2.jpg", "misellia3.jpg"];
let currentIndex = 0;

const sliderImage = document.getElementById("sliderImage");
const prevBtn = document.getElementById("prevImage");
const nextBtn = document.getElementById("nextImage");

function changeImage(index) {
    sliderImage.classList.remove("fade-anim");
    void sliderImage.offsetWidth; 
    sliderImage.src = images[index];
    sliderImage.classList.add("fade-anim");
}

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
    changeImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
    changeImage(currentIndex);
});


// --- 3. FITUR MODAL LIGHTBOX (PREVIEW GAMBAR) ---
const modal = document.getElementById("imageModal");
const previewImg = document.getElementById("previewImg");
const closeModal = document.getElementsByClassName("close-modal")[0];

sliderImage.addEventListener("click", function() {
    modal.style.display = "block";
    previewImg.src = this.src; 
});

closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

window.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});