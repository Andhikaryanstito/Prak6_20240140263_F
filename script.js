// Mengambil elemen tombol berdasarkan ID
const btnVideo = document.getElementById("btn-video");
const btnAudio = document.getElementById("btn-audio");

// Logika Alert Terminal Goki
btnVideo.addEventListener("click", () => {
    alert("▶ [SYSTEM INFO] Mengakses Archive Video Misellia 'Akhir Tak Bahagia' (Local Data)... DATA EXTRACTED.");
});

btnAudio.addEventListener("click", () => {
    alert("🔊 [AUDIO SYNC] Sinkronisasi Trek Chakra Audio 'Tak Ingin Usai' (Local MP3) Selesai. Equalizer disesuaikan ke level Expert.");
});

// Fitur Tambahan Goki (Visualizer palsu di console saat video diputar)
const video = document.getElementById("mainVideo");
video.addEventListener('play', () => {
    console.log("▶ Analyzing video data stream... Visualizer Active.");
});