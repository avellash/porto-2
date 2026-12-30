
// ==========================================
// 1. DATA LEVEL PORTOFOLIO
// Daftar bagian yang ada di dalam taman
// ==========================================

const sections = [
    "About",
    "Education History",
    "Skills",
    "Projects",
    "Certificates",
    "Contact"
];

// Jumlah level yang sudah terbuka
// Level pertama (About) terbuka sejak awal
let highestUnlocked = 0;

// Level yang sedang dikunjungi
let currentLevel = 0;


// ==========================================
// 2. MENGAMBIL ELEMEN HTML
// Menghubungkan JavaScript dengan elemen halaman
// ==========================================

const levels = document.querySelectorAll(".level");

const beePlayer = document.getElementById("bee-player");

const currentSection = document.getElementById("current-section");
const progressCount = document.getElementById("progress-count");
const progressFill = document.getElementById("progress-fill");

const toastMessage = document.getElementById("toast-message");
const toastText = toastMessage.querySelector("p");

const loadingScreen = document.getElementById("loading-screen");


// ==========================================
// 3. LOADING SCREEN
// Menyembunyikan loading setelah halaman dibuka
// ==========================================

window.addEventListener("load", () => {

    setTimeout(() => {
        loadingScreen.classList.add("hide");
    }, 2100);

});


// ==========================================
// 4. MENAMPILKAN STATUS LEVEL
// Mengatur bunga terkunci dan terbuka
// ==========================================

function renderLevels() {

    levels.forEach((level, index) => {

        // Hapus status sebelumnya
        level.classList.remove("locked", "unlocked", "current");

        // Level yang sudah terbuka
        if (index <= highestUnlocked) {

            level.classList.add("unlocked");

            // Level yang sedang dikunjungi
            if (index === currentLevel) {
                level.classList.add("current");
            }

        } else {

            // Level yang belum terbuka
            level.classList.add("locked");

        }

    });

}


// ==========================================
// 5. UPDATE PROGRESS NAVBAR
// Mengubah nama bagian dan persentase progres
// ==========================================

function updateProgress() {

    // Menampilkan nama bagian yang sedang dikunjungi
    currentSection.textContent = sections[currentLevel];

    // Menampilkan nomor progres
    progressCount.textContent =
        String(currentLevel + 1).padStart(2, "0") +
        " / " +
        String(sections.length).padStart(2, "0");

    // Menghitung persentase progres
    const percentage =
        ((highestUnlocked + 1) / sections.length) * 100;

    progressFill.style.width = percentage + "%";

}


// ==========================================
// 6. MEMINDAHKAN KARAKTER LEBAH
// Lebah mengikuti bunga yang dipilih
// ==========================================

function moveBee(levelIndex) {

    const selectedLevel = levels[levelIndex];

    // Mengambil posisi bunga
    const mapRect = document
        .getElementById("garden-map")
        .getBoundingClientRect();

    const flowerRect = selectedLevel.getBoundingClientRect();

    // Menghitung posisi bunga di dalam taman
    const x =
        flowerRect.left -
        mapRect.left +
        flowerRect.width / 2;

    const y =
        flowerRect.top -
        mapRect.top +
        flowerRect.height / 2;

    // Memindahkan lebah ke posisi bunga
    beePlayer.style.left = x + "px";
    beePlayer.style.top = y + "px";

}


// ==========================================
// 7. NOTIFIKASI LEVEL TERKUNCI
// Pesan kecil saat pengunjung memilih bunga terkunci
// ==========================================

let toastTimer;

function showToast(message) {

    // Mengisi teks notifikasi
    toastText.textContent = message;

    // Menampilkan notifikasi
    toastMessage.classList.add("show");

    // Menghapus timer sebelumnya
    clearTimeout(toastTimer);

    // Menyembunyikan notifikasi setelah beberapa detik
    toastTimer = setTimeout(() => {

        toastMessage.classList.remove("show");

    }, 2500);

}


// ==========================================
// 8. MEMBUKA LEVEL
// Mengatur perpindahan dan pembukaan level berikutnya
// ==========================================

function openLevel(levelIndex) {

    // Memeriksa apakah level masih terkunci
    if (levelIndex > highestUnlocked) {

        const previousSection = sections[levelIndex - 1];

        showToast(
            `Buka bagian ${previousSection} terlebih dahulu, ya! 🌷`
        );

        return;

    }

    // Menyimpan level yang sedang dikunjungi
    currentLevel = levelIndex;

    // Jika pengunjung membuka level terbaru,
    // buka juga level berikutnya
    if (
        levelIndex === highestUnlocked &&
        highestUnlocked < sections.length - 1
    ) {

        highestUnlocked++;

    }

    // Memperbarui tampilan level
    renderLevels();

    // Memperbarui progres navbar
    updateProgress();

    // Memindahkan lebah
    moveBee(levelIndex);

}

// ==========================================
// 9. EVENT KLIK BUNGA
// ==========================================
levels.forEach((level) => {

    level.addEventListener("click", () => {

        const levelIndex = Number(level.dataset.level);

        // Periksa apakah level terkunci
        if (levelIndex > highestUnlocked) {
            openLevel(levelIndex);
            return;
        }

        // Level About
        if (levelIndex === 0) {
            openLevel(0);
            openAbout();
            return;
        }

        // Level Education
        if (levelIndex === 1) {
            openLevel(1);
            openEducation();
            return;
        }

        // Level 2: Skills
        if (levelIndex === 2) {

            openLevel(2);
            openSkills();

            return;
        }

        if (levelIndex === 3) {
            openLevel(3);
            openProjects();
            return;
        }

        if (levelIndex === 4) {
            openLevel(4);
            openCertificates();
            return;
        }

        if (levelIndex === 5) {
            openLevel(5);
            openContact();
            return;
        }
    });

});

// ==========================================
// 10. EFEK KELopak BUNGA
// Membuat kelopak bunga jatuh dari atas layar
// ==========================================

function createPetal() {

    const petalContainer = document.getElementById("petal-container");

    // Membuat elemen kelopak baru
    const petal = document.createElement("span");

    petal.classList.add("petal");

    // Memilih karakter kelopak secara acak
    const petalCharacters = ["✿", "❀", "❁", "✾"];

    petal.textContent =
        petalCharacters[
            Math.floor(Math.random() * petalCharacters.length)
        ];

    // Mengatur posisi dan ukuran secara acak
    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (Math.random() * 10 + 10) + "px";

    petal.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    // Menambahkan kelopak ke halaman
    petalContainer.appendChild(petal);

    // Menghapus kelopak setelah animasi selesai
    setTimeout(() => {

        petal.remove();

    }, 11000);

}


// Membuat kelopak secara berkala
setInterval(createPetal, 900);


// ==========================================
// 11. EFEK SPARKLE
// Membuat cahaya kecil di sekitar taman
// ==========================================

function createSparkles() {

    const sparkleContainer =
        document.getElementById("sparkle-container");

    const gardenMap = document.getElementById("garden-map");

    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");

    sparkle.textContent = "✧";

    // Posisi sparkle di sekitar area taman
    sparkle.style.left = Math.random() * 95 + "%";
    sparkle.style.top = Math.random() * 95 + "%";

    // Menambahkan sparkle ke taman
    gardenMap.appendChild(sparkle);

    // Menghapus sparkle setelah beberapa saat
    setTimeout(() => {

        sparkle.remove();

    }, 2500);

}


// Membuat sparkle secara berkala
setInterval(createSparkles, 700);


// ==========================================
// 12. INISIALISASI HALAMAN
// Menjalankan fungsi awal ketika halaman dibuka
// ==========================================

function initializeGarden() {

    // Menampilkan status awal level
    renderLevels();

    // Menampilkan progres awal
    updateProgress();

    // Menempatkan lebah di bunga pertama
    moveBee(currentLevel);

}


// Menjalankan inisialisasi
initializeGarden();


// ==========================================
// 13. RESPONSIVE POSITION
// Menyesuaikan posisi lebah ketika ukuran layar berubah
// ==========================================

window.addEventListener("resize", () => {

    moveBee(currentLevel);

});

// Tes apakah GSAP berhasil dimuat
console.log("Versi GSAP:", gsap.version);

// Tes animasi sederhana
gsap.to("body", {
    duration: 2,
    backgroundColor: "#e8dff5",
    ease: "power1.inOut"
});


/* ========================================
   14. ANIMASI RUMPUT TERTIUP ANGIN
======================================== */
// Animasi rumput bergerak pelan tertiup angin
document.querySelectorAll(".grass-decoration").forEach((grass, index) => {
    gsap.to(grass, {
        rotation: index % 2 === 0 ? 3 : -3,
        transformOrigin: "50% 100%",
        duration: 2 + index * 0.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.15
    });
});


// ==========================
// ANIMASI ABOUT SECTION
// ==========================

// Pastikan elemen About tersedia
const aboutSection = document.querySelector(".about-section");

if (aboutSection && typeof gsap !== "undefined") {

    // Animasi foto profil
    gsap.from(".about-photo", {
        opacity: 0,
        scale: 0.7,
        rotation: -12,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 75%"
        }
    });

    // Animasi teks dan informasi
    gsap.from(".about-reveal", {
        opacity: 0,
        y: 35,
        duration: 0.8,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 75%"
        }
    });

    // Animasi hati pada foto
    gsap.to(".photo-decoration", {
        y: -8,
        rotation: 12,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}



/* =====================================
   ABOUT MODAL INTERACTION
===================================== */

// Mengambil elemen About Modal
const aboutModal = document.getElementById("about-modal");

// Fungsi membuka modal About
function openAbout() {

    if (!aboutModal) return;

    aboutModal.classList.add("active");
    document.body.classList.add("modal-open");

    // Animasi konten About menggunakan GSAP
    if (typeof gsap !== "undefined") {

        gsap.killTweensOf(".about-reveal");

        gsap.fromTo(
            ".about-modal-content .about-reveal",
            {
                opacity: 0,
                y: 25
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: "power2.out",
                delay: 0.2
            }
        );

        // Animasi foto profil
        gsap.fromTo(
            ".about-modal-content .about-photo",
            {
                opacity: 0,
                scale: 0.8,
                rotation: -8
            },
            {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.9,
                ease: "back.out(1.5)"
            }
        );

        // Animasi dekorasi hati
        gsap.to(".about-modal-content .photo-decoration", {
            y: -7,
            rotation: 12,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

// Fungsi menutup modal About
function closeAboutModal() {

    if (!aboutModal) return;

    aboutModal.classList.remove("active");
    document.body.classList.remove("modal-open");

    if (typeof gsap !== "undefined") {
        gsap.killTweensOf(".about-modal-content .photo-decoration");
    }
}

// Event tombol dan modal
if (aboutModal) {

    const aboutCloseButton = aboutModal.querySelector(".modal-close");
    const aboutCancelButton = aboutModal.querySelector(".modal-cancel");

    if (aboutCloseButton) {
        aboutCloseButton.addEventListener("click", closeAboutModal);
    }

    if (aboutCancelButton) {
        aboutCancelButton.addEventListener("click", closeAboutModal);
    }

    // Menutup modal saat area luar diklik
    aboutModal.addEventListener("click", function(event) {
        if (event.target === aboutModal) {
            closeAboutModal();
        }
    });

    // Menutup modal dengan tombol Escape
    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            aboutModal.classList.contains("active")
        ) {
            closeAboutModal();
        }
    });
}



// =====================================
// EDUCATION MODAL INTERACTION
// =====================================

// Mengambil elemen Education Modal
const educationModal = document.getElementById("education-modal");


// =====================================
// MEMBUKA EDUCATION MODAL
// =====================================

function openEducation() {

    if (!educationModal) return;

    // Menampilkan popup Education
    educationModal.classList.add("active");

    // Mengunci scroll halaman utama
    document.body.classList.add("modal-open");

    // Animasi menggunakan GSAP
    if (typeof gsap !== "undefined") {

        // Animasi utama popup
        gsap.fromTo(
            educationModal.querySelector(".education-modal-content"),
            {
                opacity: 0,
                scale: 0.92,
                y: 25
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                ease: "back.out(1.4)"
            }
        );

        // Animasi header
        gsap.fromTo(
            educationModal.querySelector(".education-header"),
            {
                opacity: 0,
                y: -15
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                delay: 0.15,
                ease: "power2.out"
            }
        );

        // Animasi kartu pengantar
        gsap.fromTo(
            educationModal.querySelector(".education-intro-card"),
            {
                opacity: 0,
                y: 15
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.45,
                delay: 0.25,
                ease: "power2.out"
            }
        );

        // Animasi setiap kartu pendidikan
        gsap.fromTo(
            educationModal.querySelectorAll(".education-item"),
            {
                opacity: 0,
                x: -25
            },
            {
                opacity: 1,
                x: 0,
                duration: 0.45,
                stagger: 0.1,
                delay: 0.3,
                ease: "power2.out"
            }
        );

        // Animasi catatan kecil
        gsap.fromTo(
            educationModal.querySelector(".education-note"),
            {
                opacity: 0,
                y: 15
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.4,
                delay: 0.8,
                ease: "power2.out"
            }
        );

    }
}


// =====================================
// MENUTUP EDUCATION MODAL
// =====================================

function closeEducation() {

    if (!educationModal) return;

    // Menutup popup
    educationModal.classList.remove("active");

    // Mengembalikan scroll halaman utama
    document.body.classList.remove("modal-open");

}


// =====================================
// TOMBOL DAN INTERAKSI MODAL
// =====================================

if (educationModal) {

    // Mengambil tombol
    const closeButton =
        educationModal.querySelector(".modal-close");

    const cancelButton =
        educationModal.querySelector(".modal-cancel");


    // Tombol X
    if (closeButton) {
        closeButton.addEventListener("click", closeEducation);
    }


    // Tombol kembali ke Home
    if (cancelButton) {
        cancelButton.addEventListener("click", closeEducation);
    }


    // Klik bagian luar popup
    educationModal.addEventListener("click", (event) => {

        if (event.target === educationModal) {
            closeEducation();
        }

    });


    // Menutup popup dengan tombol Escape
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            educationModal.classList.contains("active")
        ) {
            closeEducation();
        }

    });

}

/* =====================================
   SKILLS MODAL INTERACTION
===================================== */

// Mengambil elemen Skills Modal
const skillsModal = document.getElementById("skills-modal");

// Membuka Skills Modal
function openSkills() {

    if (!skillsModal) return;

    skillsModal.classList.add("active");
    document.body.classList.add("modal-open");

    // Animasi kartu keahlian
    if (typeof gsap !== "undefined") {

        gsap.fromTo(
            ".skills-modal-content .skill-card",
            {
                opacity: 0,
                y: 20
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.04,
                ease: "power2.out"
            }
        );

        // Animasi kartu bahasa
        gsap.fromTo(
            ".skills-modal-content .language-card",
            {
                opacity: 0,
                y: 15
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.15,
                delay: 0.3,
                ease: "power2.out"
            }
        );
    }
}

// Menutup Skills Modal
function closeSkills() {

    if (!skillsModal) return;

    skillsModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

// Tombol dan interaksi Skills
if (skillsModal) {

    const closeButton =
        skillsModal.querySelector(".modal-close");

    const cancelButton =
        skillsModal.querySelector(".modal-cancel");

    // Tombol X
    if (closeButton) {
        closeButton.addEventListener("click", closeSkills);
    }

    // Tombol kembali ke Beranda
    if (cancelButton) {
        cancelButton.addEventListener("click", closeSkills);
    }

    // Klik area luar modal
    skillsModal.addEventListener("click", (event) => {

        if (event.target === skillsModal) {
            closeSkills();
        }

    });

    // Tombol Escape
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            skillsModal.classList.contains("active")
        ) {
            closeSkills();
        }

    });
}

/* ========================================
   PROJECTS - ELEMEN HTML
======================================== */

const projectsModal = document.getElementById("projects-modal");

const projectsListView = document.getElementById("projects-list-view");
const projectDetailView = document.getElementById("project-detail-view");

const projectCards = document.querySelectorAll(".project-card");
const projectFilters = document.querySelectorAll(".project-filter");

const projectGallery = document.getElementById("project-gallery");

const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");
const galleryCounter = document.getElementById("gallery-counter");

let currentProjectImages = [];


/* ========================================
   DATA DETAIL PROYEK
 */

const projectData = {

    cnn: {
        title: "Citra CNN",
        category: "Pembelajaran Mesin · 2026",

        description:
            "Proyek klasifikasi citra berbasis web menggunakan metode Convolutional Neural Network (CNN) untuk mengklasifikasikan gambar kucing dan anjing.",

        about:
            "Citra CNN merupakan aplikasi berbasis web yang dikembangkan untuk mengklasifikasikan gambar kucing dan anjing menggunakan model Convolutional Neural Network (CNN) yang telah dilatih. Pengguna dapat mengunggah gambar, kemudian sistem akan memproses gambar tersebut dan memberikan hasil prediksi secara otomatis. Proyek ini merupakan implementasi teknik deep learning dalam pengolahan citra dan klasifikasi gambar.",

        contribution: [
            "Mengembangkan aplikasi klasifikasi citra berbasis web.",
            "Mengimplementasikan model CNN untuk klasifikasi gambar kucing dan anjing.",
            "Mengintegrasikan model yang telah dilatih ke dalam aplikasi Streamlit.",
            "Membuat antarmuka untuk mengunggah gambar dan menampilkan hasil prediksi."
        ],

        tech: [
            "Python",
            "TensorFlow",
            "CNN",
            "Streamlit",
            "NumPy",
            "Pillow"
        ],

        extra: "Proyek Pembelajaran Mesin · 2026",

        images: [
            "assets/images/projects/cnn.png",
            "assets/images/projects/cnn1.png",
            "assets/images/projects/cnn2.png"
        ],

        links: [
            {
                label: "Kunjungi Website ↗",
                url: "https://klasifikasi-kucing-anjing-ak6j5vfijsaatfj28yaktk.streamlit.app/"
            }
        ]
    },

    istage: {
        title: "I-Stage",
        category: "Pengembangan Aplikasi · 2026",

        description:
            "Proyek pengembangan aplikasi seluler berbasis Flutter yang mengangkat konsep platform hiburan dan voting trainee.",

        about:
            "I-Stage dirancang sebagai aplikasi voting trainee i-LAND 2 yang memberikan kesempatan bagi pengguna untuk mendukung trainee favorit mereka. Aplikasi menyediakan fitur autentikasi pengguna, voting, pencarian trainee, informasi peserta, hingga pengelolaan profil. Data aplikasi terintegrasi dengan Firebase untuk mendukung penyimpanan dan pembaruan informasi secara langsung.",

        contribution: [
            "Mengembangkan tampilan halaman utama dan navigasi antarhalaman.",
            "Membuat halaman voting untuk memilih trainee favorit.",
            "Mengimplementasikan fitur pencarian dan penyaringan trainee.",
            "Membuat halaman detail trainee yang menampilkan foto dan informasi peserta.",
            "Mengintegrasikan Firebase Authentication untuk proses login pengguna.",
            "Menggunakan Cloud Firestore untuk penyimpanan dan pengelolaan data aplikasi.",
            "Menerapkan Provider untuk pengelolaan state dan pembaruan data.",
            "Mengembangkan tampilan responsif untuk perangkat seluler dan desktop."
        ],

        tech: [
            "Flutter",
            "Dart",
            "Firebase Authentication",
            "Cloud Firestore",
            "Provider"
        ],

        extra: "Proyek Pengembangan Aplikasi · 2026",

        images: [
            "assets/images/projects/app.png",
            "assets/images/projects/appa.png",
            "assets/images/projects/appb.png",
            "assets/images/projects/appc.png",
            "assets/images/projects/appd.png",
            "assets/images/projects/appe.png",
            "assets/images/projects/appf.png",
            "assets/images/projects/appg.png"
        ],

        links: []
    },

    illit: {
        title: "ILLIT Album Store",
        category: "E-Commerce · 2026",

        description:
            "Aplikasi seluler berbasis Flutter yang dikembangkan sebagai toko album bertema grup K-pop ILLIT, dengan fitur katalog album dan pengelolaan antrean pembeli.",

        about:
            "ILLIT Album Store merupakan aplikasi seluler yang dibuat untuk penggemar ILLIT (GLLIT) agar dapat melihat berbagai koleksi album dan mengelola antrean pembelian. Aplikasi ini menyediakan fitur katalog album, pembuatan nomor antrean secara otomatis, pengelolaan informasi pembeli, serta pemantauan status antrean. Selain itu, tersedia pilihan tema terang dan gelap untuk memberikan pengalaman penggunaan yang lebih nyaman.",

        contribution: [
            "Mengembangkan tampilan halaman utama yang menampilkan album unggulan dan informasi antrean.",
            "Membuat katalog album yang dilengkapi gambar, nama, dan jenis album.",
            "Mengimplementasikan pembuatan nomor antrean secara otomatis.",
            "Mengembangkan pengelolaan antrean pembeli berdasarkan nama, album, dan jumlah pembelian.",
            "Mengimplementasikan pembaruan status dan penyelesaian antrean.",
            "Membuat ringkasan jumlah pembeli yang masih menunggu.",
            "Mengimplementasikan tema terang dan gelap menggunakan ThemeCubit.",
            "Mengelola state aplikasi menggunakan Flutter BLoC dan Cubit."
        ],

        tech: [
            "Flutter",
            "Dart",
            "Flutter BLoC",
            "Cubit",
            "Material 3"
        ],

        extra: "Proyek E-Commerce · 2026",

        images: [
            "assets/images/projects/illit-store.png",
            "assets/images/projects/illit-store1.png",
            "assets/images/projects/illit-store2.png",
            "assets/images/projects/illit-store3.png",
            "assets/images/projects/illit-store4.png",
            "assets/images/projects/illit-store5.png",
            "assets/images/projects/illit-store6.png"

        ],

        links: []
    },

    iland: {
        title: "I-LAND 2 Website",
        category: "Pengembangan Web · 2025",

        description:
            "Website informasi buatan penggemar yang didedikasikan untuk acara survival I-LAND 2: N/a, menampilkan profil peserta, rangkuman penampilan, daftar lagu, serta informasi mengenai grup debut IZNA.",

        about:
            "Proyek ini merupakan website informasi yang dibuat untuk membantu penggemar menjelajahi perjalanan para peserta I-LAND 2, melihat berbagai penampilan di setiap episode, serta mengetahui informasi mengenai musik dan aktivitas yang berkaitan dengan acara tersebut.",

        contribution: [
            "Merancang dan mengembangkan tata letak serta antarmuka website.",
            "Membuat bagian profil peserta yang dilengkapi peringkat dan status debut atau eliminasi.",
            "Menyusun rangkuman penampilan berdasarkan episode.",
            "Menambahkan informasi lagu-lagu yang ditampilkan dalam acara.",
            "Membuat bagian informasi peserta dan grup IZNA.",
            "Menerapkan desain responsif untuk berbagai ukuran layar."
        ],

        tech: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "GitHub Pages"
        ],

        extra: "Proyek Pengembangan Web · 2025",

        images: [
            "assets/images/projects/iland.png",
            "assets/images/projects/iland1.png",
            "assets/images/projects/iland2.png",
            "assets/images/projects/iland3.png",
            "assets/images/projects/iland4.png"
        ],

        links: [
            {
                label: "Kunjungi Website ↗",
                url: "https://avellash.github.io/iland2_info/"
            }
        ]
    },

};


/* ========================================
   MEMBUKA POPUP PROYEK
======================================== */

function openProjects() {

    if (!projectsModal) return;

    projectsModal.classList.add("active");
    document.body.classList.add("modal-open");

    // Pastikan yang terlihat adalah daftar proyek
    projectsListView.classList.remove("hidden");
    projectDetailView.classList.remove("active");

}


/* ========================================
   MENUTUP POPUP PROYEK
======================================== */

function closeProjects() {

    projectsModal.classList.remove("active");
    document.body.classList.remove("modal-open");

}


/* ========================================
   FILTER KATEGORI PROYEK
======================================== */

projectFilters.forEach((filter) => {

    filter.addEventListener("click", () => {

        // Menghapus status aktif dari filter lain
        projectFilters.forEach((item) => {
            item.classList.remove("active");
        });

        filter.classList.add("active");

        const selectedCategory = filter.dataset.filter;

        projectCards.forEach((card) => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* ========================================
   MEMBUKA DETAIL PROYEK
======================================== */

function openProjectDetail(projectId) {

    const project = projectData[projectId];

    if (!project) return;

    // Mengganti tampilan daftar menjadi detail
    projectsListView.classList.add("hidden");
    projectDetailView.classList.add("active");

    // Memasukkan informasi proyek
    document.getElementById("detail-title").textContent = project.title;

    document.getElementById("detail-category").textContent =
        project.category;

    document.getElementById("detail-description").textContent =
        project.description;

    document.getElementById("detail-about").textContent =
        project.about;

    document.getElementById("detail-extra").textContent =
        project.extra;


    // Memasukkan teknologi yang digunakan
    const techContainer = document.getElementById("detail-tech");

    techContainer.innerHTML = "";

    project.tech.forEach((technology) => {

        const techItem = document.createElement("span");

        techItem.textContent = technology;

        techContainer.appendChild(techItem);

    });

    const contributionContainer =
        document.getElementById("detail-contribution");

    contributionContainer.innerHTML = "";

    project.contribution.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        contributionContainer.appendChild(li);
    });

    // Memasukkan tautan proyek
    const linksContainer = document.getElementById("detail-links");

    linksContainer.innerHTML = "";

    project.links.forEach((link) => {

        const linkButton = document.createElement("a");

        linkButton.href = link.url;
        linkButton.textContent = link.label;
        linkButton.target = "_blank";
        linkButton.rel = "noopener noreferrer";

        linksContainer.appendChild(linkButton);

    });


    // Menampilkan galeri foto
    currentProjectImages = project.images;

    renderProjectGallery();

}


/* ========================================
   MENAMPILKAN GALERI FOTO
======================================== */

function renderProjectGallery() {

    projectGallery.innerHTML = "";

    currentProjectImages.forEach((imagePath, index) => {

        const image = document.createElement("img");

        image.src = imagePath;
        image.alt = `Foto proyek ${index + 1}`;

        projectGallery.appendChild(image);

    });

    // Kembali ke foto pertama
    projectGallery.scrollLeft = 0;

    updateGalleryCounter();

}


/* ========================================
   MENGHITUNG FOTO YANG SEDANG DITAMPILKAN
======================================== */

function updateGalleryCounter() {

    const galleryWidth = projectGallery.clientWidth;

    const currentIndex = galleryWidth > 0
        ? Math.round(projectGallery.scrollLeft / galleryWidth)
        : 0;

    galleryCounter.textContent =
        `${currentIndex + 1} / ${currentProjectImages.length}`;

}


/* ========================================
   TOMBOL FOTO SEBELUMNYA
======================================== */

galleryPrev.addEventListener("click", () => {

    projectGallery.scrollBy({
        left: -projectGallery.clientWidth,
        behavior: "smooth"
    });

});


/* ========================================
   TOMBOL FOTO BERIKUTNYA
======================================== */

galleryNext.addEventListener("click", () => {

    projectGallery.scrollBy({
        left: projectGallery.clientWidth,
        behavior: "smooth"
    });

});


/* ========================================
   UPDATE NOMOR FOTO SAAT DIGESER
======================================== */

projectGallery.addEventListener("scroll", () => {

    updateGalleryCounter();

});


/* ========================================
   KEMBALI KE DAFTAR PROYEK
======================================== */

document.getElementById("project-back").addEventListener("click", () => {

    projectDetailView.classList.remove("active");
    projectsListView.classList.remove("hidden");

});


/* ========================================
   KLIK KARTU UNTUK MELIHAT DETAIL
======================================== */

projectCards.forEach((card) => {

    card.querySelector(".project-detail-btn").addEventListener("click", () => {

        const projectId = card.dataset.project;

        openProjectDetail(projectId);

    });

});


/* ========================================
   TOMBOL TUTUP DAN KEMBALI
======================================== */

document.getElementById("projects-close").addEventListener("click", closeProjects);

document.getElementById("projects-cancel").addEventListener("click", closeProjects);


/* ========================================
   TUTUP POPUP SAAT KLIK AREA LUAR
======================================== */

projectsModal.addEventListener("click", (event) => {

    if (event.target === projectsModal) {
        closeProjects();
    }

});

// ========================================
// POPUP SERTIFIKAT
// ========================================

const certificatesModal = document.getElementById("certificates-modal");

// Membuka popup sertifikat
function openCertificates() {
    if (!certificatesModal) return;

    certificatesModal.classList.add("active");
    document.body.classList.add("modal-open");
}

// Menutup popup sertifikat
function closeCertificates() {
    if (!certificatesModal) return;

    certificatesModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

// Tombol X
document.getElementById("certificates-close")?.addEventListener("click", closeCertificates);

// Tombol kembali
document.getElementById("certificates-cancel")?.addEventListener("click", closeCertificates);

// Klik area luar popup
certificatesModal?.addEventListener("click", (event) => {
    if (event.target === certificatesModal) {
        closeCertificates();
    }
});


/* ========================================
   POPUP CONTACT
======================================== */

const contactModal = document.getElementById("contact-modal");

// Membuka popup Contact
function openContact() {
    if (!contactModal) return;

    contactModal.classList.add("active");
    document.body.classList.add("modal-open");
}

// Menutup popup Contact
function closeContact() {
    if (!contactModal) return;

    contactModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

// Tombol X
document.getElementById("contact-close")
    ?.addEventListener("click", closeContact);

// Tombol kembali
document.getElementById("contact-cancel")
    ?.addEventListener("click", closeContact);

// Klik area luar popup
contactModal?.addEventListener("click", (event) => {
    if (event.target === contactModal) {
        closeContact();
    }
});


/* ========================================
   SALIN EMAIL CONTACT
======================================== */

const copyEmailButton = document.getElementById("copy-email");

copyEmailButton?.addEventListener("click", async () => {

    const email = "avellash.tik@gmail.com";

    try {
        await navigator.clipboard.writeText(email);

        copyEmailButton.textContent = "✓";
        copyEmailButton.title = "Email berhasil disalin";

        // Kembalikan ikon setelah beberapa saat
        setTimeout(() => {
            copyEmailButton.textContent = "⧉";
            copyEmailButton.title = "Salin email";
        }, 1800);

    } catch (error) {
        // Jika fitur salin tidak tersedia
        window.prompt("Salin alamat email berikut:", email);
    }

});

/* ==========================================
   CUSTOM FLOWER CURSOR
   Kursor bunga dan kelopak berjatuhan
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const flowerCursor = document.getElementById("flower-cursor");

    // Hentikan jika elemen kursor tidak ditemukan
    if (!flowerCursor) return;

    // Periksa apakah perangkat menggunakan mouse
    const hasMouse = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    // Hormati pengaturan pengurangan animasi
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasMouse || reduceMotion) return;

    let lastPetalTime = 0;

    // Warna kelopak bunga
    const petalColors = [
        "#E9B8D0",
        "#DDB6E8",
        "#F3C7D8",
        "#F5DDAA",
        "#C9D9B8"
    ];

    // Elemen yang bisa diklik
    const clickableElements = [
        "a",
        "button",
        "input",
        "select",
        "textarea",
        "[role='button']",
        ".level",
        ".level-item",
        ".project-card",
        ".skill-card",
        ".modal-close",
        ".modal-cancel"
    ].join(", ");

    // ======================================
    // GERAKAN KURSOR
    // ======================================

    document.addEventListener("mousemove", (event) => {

        const mouseX = event.clientX;
        const mouseY = event.clientY;

        flowerCursor.style.left = `${mouseX}px`;
        flowerCursor.style.top = `${mouseY}px`;

        flowerCursor.classList.add("visible");

        // Batasi jumlah kelopak yang muncul
        const currentTime = Date.now();

        if (currentTime - lastPetalTime < 65) return;

        lastPetalTime = currentTime;

        createFallingPetal(mouseX, mouseY);
    });

    // Sembunyikan kursor ketika keluar halaman
    document.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) {
            flowerCursor.classList.remove("visible");
            flowerCursor.classList.remove("hovering");
        }
    });

    document.addEventListener("mouseenter", () => {
        flowerCursor.classList.add("visible");
    });

    // ======================================
    // PERUBAHAN KURSOR SAAT HOVER
    // ======================================

    document.addEventListener("mouseover", (event) => {

        const target = event.target.closest(clickableElements);

        if (target) {
            flowerCursor.classList.add("hovering");
        }
    });

    document.addEventListener("mouseout", (event) => {

        const target = event.target.closest(clickableElements);
        const nextTarget = event.relatedTarget;

        if (
            target &&
            (!nextTarget || !nextTarget.closest(clickableElements))
        ) {
            flowerCursor.classList.remove("hovering");
        }
    });

    // ======================================
    // EFEK KETIKA DIKLIK
    // ======================================

    document.addEventListener("mousedown", () => {
        flowerCursor.classList.add("clicking");
    });

    document.addEventListener("mouseup", () => {
        flowerCursor.classList.remove("clicking");
    });

    // ======================================
    // MEMBUAT KELOPAK BERJATUHAN
    // ======================================

    function createFallingPetal(x, y) {

        const petal = document.createElement("span");

        petal.classList.add("falling-petal");

        // Pilih warna kelopak secara acak
        const randomColor = petalColors[
            Math.floor(Math.random() * petalColors.length)
        ];

        petal.style.background = randomColor;

        // Posisi awal kelopak
        petal.style.left = `${x + (Math.random() * 16 - 8)}px`;
        petal.style.top = `${y + 8}px`;

        // Arah jatuh dan putaran acak
        petal.style.setProperty(
            "--petal-x",
            `${Math.random() * 70 - 35}px`
        );

        petal.style.setProperty(
            "--petal-rotate",
            `${Math.random() * 360 - 180}deg`
        );

        document.body.appendChild(petal);

        // Hapus kelopak setelah animasi selesai
        petal.addEventListener("animationend", () => {
            petal.remove();
        });
    }

});
