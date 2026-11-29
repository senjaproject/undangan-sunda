// ==============================
// ELEMENT
// ==============================

const openInvitation = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const mainContent = document.getElementById("mainContent");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const doveOne = document.querySelector(".dove-one");
const doveTwo = document.querySelector(".dove-two");


// ==============================
// BUKA UNDANGAN
// ==============================

openInvitation.addEventListener("click", async function () {

    // Hilangkan cover
    cover.style.display = "none";

    // Tampilkan isi undangan
    mainContent.classList.remove("hidden");

    // Scroll ke awal halaman
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Jalankan musik
    playMusic();

    // Jalankan animasi merpati
    flyDoves();

});


// ==============================
// MUSIK
// ==============================

async function playMusic() {

    try {

        await backgroundMusic.play();

        musicButton.classList.add("playing");
        musicButton.innerHTML = "♫";

    } catch (error) {

        console.log("Musik belum dapat diputar.");

        musicButton.classList.remove("playing");
        musicButton.innerHTML = "▶";

    }

}


// Tombol musik ON / OFF

musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        playMusic();

    } else {

        backgroundMusic.pause();

        musicButton.classList.remove("playing");
        musicButton.innerHTML = "▶";

    }

});


// ==============================
// ANIMASI MERPATI
// ==============================

function flyDoves() {

    doveOne.classList.remove("fly");
    doveTwo.classList.remove("fly");

    // Reset animasi
    void doveOne.offsetWidth;
    void doveTwo.offsetWidth;

    // Mulai terbang
    doveOne.classList.add("fly");
    doveTwo.classList.add("fly");

}


// Ulang animasi merpati setiap 15 detik

setInterval(function () {

    if (!mainContent.classList.contains("hidden")) {

        flyDoves();

    }

}, 15000);


// ==============================
// COUNTDOWN
// ==============================

// Ganti tanggal sesuai acara
// Format: Tahun, Bulan (0-11), Tanggal, Jam

const weddingDate = new Date(
    2026,
    11,
    20,
    8,
    0,
    0
).getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;

    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}


// Jalankan countdown
updateCountdown();

setInterval(updateCountdown, 1000);


// ==============================
// RSVP WHATSAPP
// ==============================

// GANTI nomor WhatsApp dengan nomor penerima
// Gunakan kode negara Indonesia 62
// Contoh: 628123456789

const whatsappNumber = "628123456789";

const whatsappMessage =
    "Assalamu'alaikum, saya ingin mengonfirmasi kehadiran pada acara pernikahan Putra & Putri. Terima kasih.";


const rsvpButton = document.getElementById("rsvpButton");

rsvpButton.href =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(whatsappMessage);


// ==============================
// ANIMASI SAAT SCROLL
// ==============================

const galleryItems = document.querySelectorAll(".gallery-item");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


galleryItems.forEach(function (item) {

    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = "all 0.8s ease";

    observer.observe(item);

});


// ==============================
// CONSOLE
// ==============================

console.log("Undangan digital Sunda berhasil dimuat!");