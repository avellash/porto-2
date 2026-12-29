/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Buka atau tutup menu saat tombol ditekan
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');

        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', String(isOpen));

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );
    });

    // Tutup menu setelah salah satu tautan dipilih
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        });
    });
}


/* ========================================
   2. SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(
    '.section-heading, .about-container, .education-history, .skill-card, .project-card, .contact-container'
);

// Tambahkan class reveal ke elemen yang akan dianimasikan
revealElements.forEach((element) => {
    element.classList.add('reveal');
});

// Tampilkan elemen ketika masuk ke area layar
if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {
    // Tampilkan semua elemen jika browser tidak mendukung IntersectionObserver
    revealElements.forEach((element) => {
        element.classList.add('show');
    });
}


/* ========================================
   3. ACTIVE NAVIGATION LINK
======================================== */

const pageSections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window && pageSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute('id');

                    navLinks.forEach((link) => {
                        const isCurrent =
                            link.getAttribute('href') === `#${currentId}`;

                        link.classList.toggle('active', isCurrent);
                    });
                }
            });
        },
        {
            rootMargin: '-35% 0px -55% 0px'
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}

/* ========================================
   4. LANGUAGE SWITCH
   Mengatur pergantian bahasa Inggris dan Indonesia
======================================== */

// Daftar terjemahan
const translations = {
    en: {
        // Navbar
        navHome: 'Home',
        navAbout: 'About',
        navEducation: 'Education',
        navSkills: 'Skills',
        navProjects: 'Projects',
        navContact: 'Contact',

        // Home
        heroSubtitle: '✿ WELCOME TO MY PORTFOLIO ✿',
        heroTitle: 'Hello, I\'m <span>Avella.</span>',
        heroRole: 'Informatics Student',
        heroDescription: 'I am <strong>Avella Salsabella Hermawan</strong>, but you can call me <strong>Avella</strong>. I am currently an Informatics student at <strong>Universitas Mulawarman</strong>. I enjoy learning new things, exploring technology, and creating interesting projects. Welcome to my little corner of the internet! ♡',
        heroButton1: 'Explore My Works',
        heroButton2: 'About Me',
        heroCaption: 'a little piece of me',
        heroDecoration: 'growing through creativity & technology ✿',

        // About
        aboutSubtitle: 'GET TO KNOW ME',
        aboutTitle: 'A Little About Me',
        aboutDescription: 'Some things about the person behind this portfolio.',
        aboutHello: 'Hello there! <span>♡</span>',
        aboutName: 'Name',
        aboutNickname: 'Nickname',
        aboutBirth: 'Place of Birth',
        aboutLiving: 'Currently Living',
        aboutInterests: 'Interests',
        aboutParagraph1: 'I am an Informatics student who enjoys exploring technology and understanding how things work behind the scenes. I like learning new concepts, experimenting with different tools, and challenging myself to understand how technology can be used to solve problems and create meaningful solutions.',
        aboutParagraph2: 'I have a special interest in <strong>Machine Learning, Artificial Intelligence (AI), and Cyber Security</strong>. I am curious about how machines learn from data, how AI can make technology smarter, and how digital systems can be protected from security threats. This interest encourages me to keep exploring and deepening my knowledge in these fields.',
        aboutParagraph3: 'This portfolio is a collection of my learning journey, projects, and experiences as I grow in the world of technology. I am always open to learning new things, exploring possibilities, and continuously improving myself. ♡',

        // Education
        educationSubtitle: 'MY JOURNEY',
        educationTitle: 'Education History',
        educationDescription: 'A little look at my educational journey.',
        kindergarten: 'Kindergarten',
        elementary: 'Elementary School',
        juniorHigh: 'Junior High School',
        seniorHigh: 'Senior High School',
        university: 'University - Informatics',

        // Skills
        skillsSubtitle: 'WHAT I CAN DO',
        skillsTitle: 'My Skills',
        skillsDescription: 'Technologies and tools I\'ve been learning.',
        skillHTML: 'Building the structure of websites.',
        skillCSS: 'Styling and designing web pages.',
        skillJS: 'Adding interactions to websites.',
        skillTensorFlow: 'Building and training custom CNN models.',
        skillPython: 'Exploring programming and data.',
        skillFlutter: 'Creating mobile application interfaces.',

        // Projects
        projectsSubtitle: 'MY CREATIVE JOURNEY',
        projectsTitle: 'Featured Projects',
        projectsDescription: 'A collection of projects I\'ve worked on.',
        categoryML: 'Machine Learning',
        categoryWeb: 'Web Development',
        categoryApp: 'App Development',
        categoryEcommerce: 'E-Commerce',
        projectCNN: 'A web-based image classification project that uses Convolutional Neural Network (CNN) technology.',
        projectILAND: 'A fan-made website featuring participant profiles, performances, songs, and information about the survival show.',
        projectIStage: 'A mobile application project developed as part of my learning journey in application development.',
        projectILLIT: 'An album store project inspired by ILLIT, featuring album collections and a shopping experience for fans.',
        viewProject: 'View Project →',
        viewSource: 'View Source Code →',

        // Contact
        contactSubtitle: 'LET\'S CONNECT',
        contactTitle: 'Let\'s Stay in Touch!',
        contactDescription: 'Have something to share or just want to say hello? Feel free to reach out. I\'d love to hear from you!',
        contactEmail: 'Email Me',
        contactButton: 'Say Hello ♡',

        // Footer
        footerMade: 'Made with <span>♡</span> by Avella',
        footerCopyright: '© 2026 All Rights Reserved.'
    },

    id: {
        // Navbar
        navHome: 'Beranda',
        navAbout: 'Tentang',
        navEducation: 'Pendidikan',
        navSkills: 'Keahlian',
        navProjects: 'Proyek',
        navContact: 'Kontak',

        // Home
        heroSubtitle: '✿ SELAMAT DATANG DI PORTOFOLIO SAYA ✿',
        heroTitle: 'Halo, saya <span>Avella.</span>',
        heroRole: 'Mahasiswa Informatika',
        heroDescription: 'Saya <strong>Avella Salsabella Hermawan</strong>, tetapi kamu bisa memanggil saya <strong>Avella</strong>. Saat ini saya merupakan mahasiswa di <strong>Universitas Mulawarman</strong>, jurusan Informatika. Saya senang mempelajari hal baru, mengeksplorasi teknologi, dan membuat berbagai proyek menarik. Selamat datang di sudut kecil internet saya! ♡',
        heroButton1: 'Jelajahi Karya Saya',
        heroButton2: 'Tentang Saya',
        heroCaption: 'sedikit tentang diriku',
        heroDecoration: 'bertumbuh melalui kreativitas & teknologi ✿',

        // About
        aboutSubtitle: 'KENALI SAYA',
        aboutTitle: 'Sedikit Tentang Saya',
        aboutDescription: 'Beberapa hal tentang sosok di balik portofolio ini.',
        aboutHello: 'Halo! ♡',
        aboutName: 'Nama',
        aboutNickname: 'Nama Panggilan',
        aboutBirth: 'Tempat Lahir',
        aboutLiving: 'Saat Ini Tinggal',
        aboutInterests: 'Minat',
        aboutParagraph1: 'Saya adalah mahasiswa Informatika yang senang mengeksplorasi teknologi dan memahami cara kerja berbagai hal di balik layar. Saya suka mempelajari konsep baru, bereksperimen dengan berbagai tools, dan menantang diri sendiri untuk memahami bagaimana teknologi dapat digunakan untuk memecahkan masalah serta menciptakan solusi yang bermakna.',
        aboutParagraph2: 'Saya memiliki ketertarikan khusus pada <strong>Machine Learning, Artificial Intelligence (AI), dan Cyber Security</strong>. Saya penasaran bagaimana mesin dapat belajar dari data, bagaimana AI dapat membuat teknologi menjadi lebih cerdas, dan bagaimana sistem digital dapat dilindungi dari ancaman keamanan. Ketertarikan ini mendorong saya untuk terus mengeksplorasi dan memperdalam pengetahuan di bidang tersebut.',
        aboutParagraph3: 'Portofolio ini merupakan kumpulan perjalanan belajar, proyek, dan pengalaman saya seiring berkembang di dunia teknologi. Saya selalu terbuka untuk mempelajari hal baru, mengeksplorasi berbagai kemungkinan, dan terus mengembangkan diri. ♡',

        // Education
        educationSubtitle: 'PERJALANAN SAYA',
        educationTitle: 'Riwayat Pendidikan',
        educationDescription: 'Sekilas tentang perjalanan pendidikan saya.',
        kindergarten: 'Taman Kanak-Kanak',
        elementary: 'Sekolah Dasar',
        juniorHigh: 'Sekolah Menengah Pertama',
        seniorHigh: 'Sekolah Menengah Atas',
        university: 'Universitas - Informatika',

        // Skills
        skillsSubtitle: 'KEMAMPUAN SAYA',
        skillsTitle: 'Keahlian Saya',
        skillsDescription: 'Teknologi dan tools yang sedang saya pelajari.',
        skillHTML: 'Membangun struktur situs web.',
        skillCSS: 'Mengatur tampilan dan desain halaman web.',
        skillJS: 'Menambahkan interaksi pada situs web.',
        skillTensorFlow: 'Membangun dan melatih model CNN khusus.',
        skillPython: 'Mengeksplorasi pemrograman dan data.',
        skillFlutter: 'Membuat antarmuka aplikasi mobile.',

        // Projects
        projectsSubtitle: 'PERJALANAN KREATIF SAYA',
        projectsTitle: 'Proyek Unggulan',
        projectsDescription: 'Kumpulan proyek yang pernah saya kerjakan.',
        categoryML: 'Machine Learning',
        categoryWeb: 'Pengembangan Web',
        categoryApp: 'Pengembangan Aplikasi',
        categoryEcommerce: 'E-Commerce',
        projectCNN: 'Proyek klasifikasi gambar berbasis web yang menggunakan teknologi Convolutional Neural Network (CNN).',
        projectILAND: 'Situs web buatan penggemar yang menampilkan profil peserta, penampilan, lagu, dan informasi tentang survival show.',
        projectIStage: 'Proyek aplikasi mobile yang dikembangkan sebagai bagian dari perjalanan belajar saya dalam pengembangan aplikasi.',
        projectILLIT: 'Proyek toko album yang terinspirasi dari ILLIT, menampilkan koleksi album dan pengalaman berbelanja bagi para penggemar.',
        viewProject: 'Lihat Proyek →',
        viewSource: 'Lihat Kode Sumber →',

        // Contact
        contactSubtitle: 'MARI TERHUBUNG',
        contactTitle: 'Mari Tetap Terhubung!',
        contactDescription: 'Punya sesuatu untuk dibagikan atau sekadar ingin menyapa? Jangan ragu untuk menghubungi saya. Saya senang mendengar kabar dari Anda!',
        contactEmail: 'Hubungi Saya melalui Email',
        contactButton: 'Sapa Saya ♡',

        // Footer
        footerMade: 'Dibuat dengan <span>♡</span> oleh Avella',
        footerCopyright: '© 2026 Hak Cipta Dilindungi.'
    }
};


/* ========================================
   5. LANGUAGE SWITCH FUNCTION
======================================== */

// Mengambil tombol bahasa
const languageButtons = document.querySelectorAll('.language-btn');

// Mengambil elemen yang memiliki atribut terjemahan
const translatableElements = document.querySelectorAll(
    '[data-i18n], [data-i18n-html]'
);


// Fungsi untuk mengganti bahasa
function setLanguage(language) {
    const dictionary = translations[language];

    // Hentikan proses jika bahasa tidak tersedia
    if (!dictionary) return;

    // Mengubah atribut bahasa pada HTML
    document.documentElement.lang = language;

    // Mengganti teks setiap elemen
    translatableElements.forEach((element) => {
        const textKey = element.dataset.i18n;
        const htmlKey = element.dataset.i18nHtml;

        if (textKey && dictionary[textKey] !== undefined) {
            element.textContent = dictionary[textKey];
        }

        if (htmlKey && dictionary[htmlKey] !== undefined) {
            element.innerHTML = dictionary[htmlKey];
        }
    });

    // Mengubah tampilan tombol bahasa yang aktif
    languageButtons.forEach((button) => {
        const isActive = button.dataset.lang === language;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    // Memperbarui bagian lain yang memiliki konten dinamis
    document.dispatchEvent(
        new CustomEvent('portfolioLanguageChanged', {
            detail: { language }
        })
    );

    // Menyimpan pilihan bahasa pengguna
    try {
        localStorage.setItem('portfolioLanguage', language);
    } catch (error) {
        // Tetap menjalankan pergantian bahasa jika penyimpanan tidak tersedia
    }
}


// Menambahkan event click pada tombol bahasa
languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
        setLanguage(button.dataset.lang);

        // Menutup menu navigasi setelah bahasa dipilih
        if (navMenu && menuToggle) {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        }
    });
});


// Mengambil bahasa yang pernah dipilih pengguna
let savedLanguage = 'en';

try {
    savedLanguage = localStorage.getItem('portfolioLanguage') || 'en';
} catch (error) {
    // Gunakan bahasa Inggris jika localStorage tidak tersedia
}

// Memastikan bahasa yang tersimpan valid
if (!translations[savedLanguage]) {
    savedLanguage = 'en';
}

// Menerapkan bahasa saat halaman pertama kali dibuka
setLanguage(savedLanguage);

/* ========================================
   6. HOME - INTERACTIVE EFFECTS
======================================== */

(() => {
    // Periksa preferensi animasi pengunjung
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    /* ------------------------------------
       1. TYPING ANIMATION
    ------------------------------------ */

    const typingElement = document.getElementById("typing-text");

    const roles = {
        en: [
            "creativity",
            "technology",
            "web development",
            "machine learning",
            "new possibilities"
        ],
        id: [
            "kreativitas",
            "teknologi",
            "pengembangan web",
            "machine learning",
            "hal baru"
        ]
    };

    let currentRoleIndex = 0;
    let currentCharacter = 0;
    let deleting = false;
    let typingTimer;

    function typeRole() {
        if (!typingElement) return;

        const language = document.documentElement.lang === "id"
            ? "id"
            : "en";

        const currentRoles = roles[language];
        const currentWord = currentRoles[currentRoleIndex];

        if (deleting) {
            currentCharacter--;
        } else {
            currentCharacter++;
        }

        typingElement.textContent = currentWord.substring(
            0,
            currentCharacter
        );

        let delay = deleting ? 45 : 90;

        if (!deleting && currentCharacter === currentWord.length) {
            deleting = true;
            delay = 1500;
        } else if (deleting && currentCharacter === 0) {
            deleting = false;

            currentRoleIndex =
                (currentRoleIndex + 1) % currentRoles.length;

            delay = 350;
        }

        typingTimer = setTimeout(typeRole, delay);
    }

    if (typingElement) {
        typeRole();

        // Menyesuaikan teks ketika bahasa website diganti
        const languageObserver = new MutationObserver(() => {
            clearTimeout(typingTimer);

            currentRoleIndex = 0;
            currentCharacter = 0;
            deleting = false;

            typingElement.textContent = "";

            typeRole();
        });

        languageObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["lang"]
        });
    }


    /* ------------------------------------
       2. FALLING FLOWER PETALS
    ------------------------------------ */

    const petalContainer = document.getElementById("petal-container");

    if (petalContainer) {
        const petalSymbols = ["✿", "❀", "✽", "·"];

        for (let i = 0; i < 18; i++) {
            const petal = document.createElement("span");

            petal.className = "petal";

            petal.textContent =
                petalSymbols[i % petalSymbols.length];

            petal.style.setProperty(
                "--petal-left",
                `${(i * 37 + 11) % 100}%`
            );

            petal.style.setProperty(
                "--petal-size",
                `${12 + (i % 4) * 5}px`
            );

            petal.style.setProperty(
                "--petal-duration",
                `${9 + (i % 6) * 2}s`
            );

            petal.style.setProperty(
                "--petal-delay",
                `${-(i % 10) * 1.5}s`
            );

            petalContainer.appendChild(petal);
        }
    }


    /* ------------------------------------
       3. PROFILE CARD 3D TILT
    ------------------------------------ */

    const profileCard = document.getElementById("profile-card");

    if (profileCard && window.matchMedia("(hover: hover)").matches) {
        profileCard.addEventListener("mousemove", (event) => {
            const rect = profileCard.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            profileCard.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        profileCard.addEventListener("mouseleave", () => {
            profileCard.style.transform =
                "rotateX(0deg) rotateY(0deg)";
        });
    }


    /* ------------------------------------
       4. BACKGROUND LIGHT FOLLOWS CURSOR
    ------------------------------------ */

    const hero = document.querySelector(".hero");

    if (hero && window.matchMedia("(hover: hover)").matches) {
        hero.addEventListener("pointermove", (event) => {
            const rect = hero.getBoundingClientRect();

            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;

            hero.style.setProperty("--mouse-x", `${x}%`);
            hero.style.setProperty("--mouse-y", `${y}%`);
        });
    }

})();


/* ========================================
   7. FLOWER CURSOR & PETAL TRAIL
======================================== */

(() => {
    // Periksa apakah perangkat menggunakan mouse
    const hasMouse = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    // Hormati pengaturan pengurangan animasi
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasMouse || reduceMotion) return;

    // Pilihan bentuk bunga dan kelopak
    const flowerSymbols = ["✿", "❀", "✽"];
    const petalSymbols = ["✿", "❀", "·", "✧"];

    // Membuat elemen kursor bunga
    const cursor = document.createElement("div");

    cursor.className = "flower-cursor";
    cursor.textContent = "✿";

    document.body.appendChild(cursor);

    let lastX = 0;
    let lastY = 0;

    // Membuat kelopak yang jatuh
    function createPetal(x, y) {
        const petal = document.createElement("span");

        petal.className = "cursor-petal";

        petal.textContent =
            petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

        // Posisi awal kelopak
        petal.style.left = `${x}px`;
        petal.style.top = `${y}px`;

        // Variasi ukuran dan gerakan
        petal.style.setProperty(
            "--petal-size",
            `${10 + Math.random() * 12}px`
        );

        petal.style.setProperty(
            "--petal-x",
            `${-35 + Math.random() * 70}px`
        );

        petal.style.setProperty(
            "--petal-y",
            `${35 + Math.random() * 65}px`
        );

        petal.style.setProperty(
            "--petal-rotation",
            `${Math.random() * 360}deg`
        );

        petal.style.setProperty(
            "--petal-duration",
            `${1.2 + Math.random() * 1.2}s`
        );

        document.body.appendChild(petal);

        // Hapus elemen setelah animasi selesai
        petal.addEventListener("animationend", () => {
            petal.remove();
        });
    }

    // Mengikuti pergerakan mouse
    document.addEventListener("pointermove", (event) => {
        const x = event.clientX;
        const y = event.clientY;

        cursor.style.left = `${x}px`;
        cursor.style.top = `${y}px`;

        // Buat kelopak jika mouse bergerak cukup jauh
        const distance = Math.hypot(
            x - lastX,
            y - lastY
        );

        if (distance > 18) {
            createPetal(x, y);

            lastX = x;
            lastY = y;
        }
    });

    // Efek saat kursor berada di atas elemen interaktif
    document.querySelectorAll(
        "a, button, input, textarea, select"
    ).forEach((element) => {
        element.addEventListener("mouseenter", () => {
            cursor.classList.add("hovering");
            cursor.textContent = "❀";
        });

        element.addEventListener("mouseleave", () => {
            cursor.classList.remove("hovering");
            cursor.textContent = "✿";
        });
    });

})();

/* ========================================
   PROJECTS - FILTER, MODAL & GALLERY
======================================== */

/* ----------------------------------------
   1. DATA PROJECT
---------------------------------------- */

const projectsData = {
    cnn: {
        title: "Citra CNN",
        categoryKey: "categoryML",
        year: "",

        description: {
            en: "Web-based image classification project using Convolutional Neural Network (CNN).",
            id: "Proyek klasifikasi gambar berbasis web menggunakan metode Convolutional Neural Network (CNN)."
        },

        overview: {
            en: "A web-based image classification project designed to classify cat and dog images using CNN.",
            id: "Website klasifikasi gambar yang dirancang untuk mengenali gambar kucing dan anjing menggunakan metode CNN."
        },

        role: {
            en: "Project details will be updated.",
            id: "Detail proyek akan diperbarui."
        },

        technologies: [],

        images: [
            "assets/images/projects/cnn.png"
        ],

        demo: "https://klasifikasi-kucing-anjing-ak6j5vfijsaatfj28yaktk.streamlit.app/",
        source: ""
    },

    iland: {
        title: "I-LAND 2 Website",
        categoryKey: "categoryWeb",
        year: "",

        description: {
            en: "A fan-made website featuring participant profiles, performances, songs, and information about I-LAND 2.",
            id: "Website penggemar yang menampilkan profil peserta, penampilan, lagu, dan informasi seputar I-LAND 2."
        },

        overview: {
            en: "An informational website created for fans of the survival show I-LAND 2.",
            id: "Website informasi yang dibuat untuk penggemar survival show I-LAND 2."
        },

        role: {
            en: "Project details will be updated.",
            id: "Detail proyek akan diperbarui."
        },

        technologies: [],

        images: [
            "assets/images/projects/iland.png"
        ],

        demo: "https://avellash.github.io/iland2_info/",
        source: ""
    },

    istage: {
        title: "I-Stage",
        categoryKey: "categoryApp",
        year: "",

        description: {
            en: "A mobile application project developed as part of learning application development.",
            id: "Proyek aplikasi mobile yang dikembangkan sebagai bagian dari proses pembelajaran pengembangan aplikasi."
        },

        overview: {
            en: "A mobile application project focused on exploring mobile app development.",
            id: "Proyek aplikasi mobile yang berfokus pada eksplorasi pengembangan aplikasi."
        },

        role: {
            en: "Project details will be updated.",
            id: "Detail proyek akan diperbarui."
        },

        technologies: [],

        images: [
            "assets/images/projects/app.png"
        ],

        demo: "",
        source: "https://github.com/avellash/POSTTEST_MOBILE"
    },

    illit: {
        title: "ILLIT Album Store",
        categoryKey: "categoryEcommerce",
        year: "",

        description: {
            en: "An album store inspired by ILLIT, featuring an album collection and shopping experience.",
            id: "Website toko album yang terinspirasi dari ILLIT, dengan koleksi album dan pengalaman berbelanja."
        },

        overview: {
            en: "An e-commerce website concept inspired by the K-pop group ILLIT.",
            id: "Konsep website e-commerce yang terinspirasi dari grup K-pop ILLIT."
        },

        role: {
            en: "Project details will be updated.",
            id: "Detail proyek akan diperbarui."
        },

        technologies: [],

        images: [
            "assets/images/projects/illit-store.png"
        ],

        demo: "",
        source: "https://github.com/apela-la/Illit_Album_Store"
    }
};


/* ----------------------------------------
   2. PROJECT FILTER
---------------------------------------- */

const filterButtons = document.querySelectorAll(".project-filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        // Mengatur tombol filter yang aktif
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Menampilkan proyek sesuai kategori
        projectCards.forEach(card => {
            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {
                card.classList.remove("filter-hidden");
            } else {
                card.classList.add("filter-hidden");
            }
        });
    });
});

/* ----------------------------------------
   3. PROJECT MODAL ELEMENTS
---------------------------------------- */

// Mengambil elemen modal
const projectModal = document.getElementById("project-modal");

const projectModalClose = document.querySelectorAll(
    "[data-close-modal]"
);

const projectOpenButtons = document.querySelectorAll(
    ".project-open-btn"
);

// Elemen informasi proyek
const modalImage = document.getElementById("modal-project-image");
const modalCategory = document.getElementById("modal-project-category");
const modalYear = document.getElementById("modal-project-year");
const modalTitle = document.getElementById("modal-project-title");
const modalDescription = document.getElementById("modal-project-description");
const modalOverview = document.getElementById("modal-project-overview");
const modalRole = document.getElementById("modal-project-role");

// Elemen galeri
const galleryCurrent = document.getElementById("gallery-current");
const galleryTotal = document.getElementById("gallery-total");

const galleryThumbnails = document.getElementById(
    "project-gallery-thumbnails"
);

const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");

// Link proyek
const demoLink = document.getElementById("modal-project-demo");
const sourceLink = document.getElementById("modal-project-source");

const techContainer = document.getElementById(
    "modal-project-technologies"
);

// Status modal dan galeri
let currentProject = null;
let currentImageIndex = 0;
let lastFocusedElement = null;


/* ----------------------------------------
   4. OPEN PROJECT MODAL
---------------------------------------- */

projectOpenButtons.forEach(button => {
    button.addEventListener("click", () => {
        const projectId = button.dataset.project;
        const project = projectsData[projectId];

        if (!project || !projectModal) return;

        lastFocusedElement = button;

        openProjectModal(project);
    });
});


/* ----------------------------------------
   5. UPDATE PROJECT MODAL TEXT
---------------------------------------- */

function updateProjectModalText(project) {
    if (!project) return;

    const language =
        document.documentElement.lang === "id" ? "id" : "en";

    const translationsForLanguage = translations[language];

    // Mengatur judul dan kategori
    if (modalTitle) {
        modalTitle.textContent = project.title;
    }

    if (modalCategory) {
        modalCategory.textContent =
            translationsForLanguage[project.categoryKey] ||
            project.categoryKey;
    }

    // Mengatur tahun
    if (modalYear) {
        modalYear.textContent = project.year
            ? project.year
            : language === "id"
                ? "Tahun —"
                : "Year —";
    }

    // Mengatur deskripsi proyek
    if (modalDescription) {
        modalDescription.textContent = project.description[language];
    }

    // Mengatur overview
    if (modalOverview) {
        modalOverview.textContent = project.overview[language];
    }

    // Mengatur peran dalam proyek
    if (modalRole) {
        modalRole.textContent = project.role[language];
    }

    // Mengatur placeholder teknologi
    if (techContainer && project.technologies) {
        techContainer.innerHTML = "";

        if (project.technologies.length > 0) {
            project.technologies.forEach(technology => {
                const tag = document.createElement("span");

                tag.className = "project-tech-tag";
                tag.textContent = technology;

                techContainer.appendChild(tag);
            });
        } else {
            const placeholder = document.createElement("span");

            placeholder.className = "project-tech-tag";
            placeholder.textContent =
                language === "id"
                    ? "Akan diperbarui"
                    : "To be updated";

            techContainer.appendChild(placeholder);
        }
    }
}


/* ----------------------------------------
   6. UPDATE LANGUAGE WHEN MODAL IS OPEN
---------------------------------------- */

document.addEventListener("portfolioLanguageChanged", () => {
    if (currentProject && projectModal?.classList.contains("active")) {
        updateProjectModalText(currentProject);
    }
});


/* ----------------------------------------
   7. OPEN MODAL FUNCTION
---------------------------------------- */

function openProjectModal(project) {
    if (!projectModal) return;

    currentProject = project;
    currentImageIndex = 0;

    // Memperbarui informasi proyek
    updateProjectModalText(project);

    // Mengatur link demo dan source code
    setProjectLink(demoLink, project.demo);
    setProjectLink(sourceLink, project.source);

    // Menampilkan galeri
    renderProjectGallery();

    // Membuka modal
    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const closeButton = projectModal.querySelector(
        ".project-modal-close"
    );

    if (closeButton) {
        closeButton.focus();
    }
}


/* ----------------------------------------
   8. SET PROJECT LINK
---------------------------------------- */

function setProjectLink(element, url) {
    if (!element) return;

    if (url) {
        element.href = url;
        element.style.display = "inline-flex";
        element.target = "_blank";
        element.rel = "noopener noreferrer";
    } else {
        element.style.display = "none";
        element.removeAttribute("href");
    }
}


/* ----------------------------------------
   9. CLOSE PROJECT MODAL
---------------------------------------- */

function closeProjectModal() {
    if (!projectModal) return;

    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    // Mengembalikan fokus ke tombol pembuka modal
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}


// Tombol close dan overlay
projectModalClose.forEach(element => {
    element.addEventListener("click", closeProjectModal);
});


// Menutup modal menggunakan tombol Escape
document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        projectModal?.classList.contains("active")
    ) {
        closeProjectModal();
    }
});


/* ----------------------------------------
   10. RENDER PROJECT GALLERY
---------------------------------------- */

function renderProjectGallery() {
    if (!currentProject) return;

    const images = currentProject.images;

    if (!images || images.length === 0) return;

    // Menampilkan gambar utama
    if (modalImage) {
        modalImage.src = images[currentImageIndex];
        modalImage.alt = currentProject.title;
    }

    // Memperbarui nomor gambar
    if (galleryCurrent) {
        galleryCurrent.textContent = currentImageIndex + 1;
    }

    if (galleryTotal) {
        galleryTotal.textContent = images.length;
    }

    // Membuat thumbnail
    if (galleryThumbnails) {
        galleryThumbnails.innerHTML = "";

        images.forEach((image, index) => {
            const thumbnail = document.createElement("button");
            const thumbnailImage = document.createElement("img");

            thumbnail.type = "button";
            thumbnail.className = "gallery-thumbnail";

            if (index === currentImageIndex) {
                thumbnail.classList.add("active");
            }

            thumbnailImage.src = image;
            thumbnailImage.alt =
                `${currentProject.title} image ${index + 1}`;

            thumbnail.appendChild(thumbnailImage);

            thumbnail.addEventListener("click", () => {
                currentImageIndex = index;
                renderProjectGallery();
            });

            galleryThumbnails.appendChild(thumbnail);
        });
    }

    // Menyembunyikan navigasi jika hanya ada satu gambar
    const hasMultipleImages = images.length > 1;

    if (galleryPrev) {
        galleryPrev.style.display =
            hasMultipleImages ? "flex" : "none";
    }

    if (galleryNext) {
        galleryNext.style.display =
            hasMultipleImages ? "flex" : "none";
    }

    if (galleryThumbnails) {
        galleryThumbnails.style.display =
            hasMultipleImages ? "flex" : "none";
    }
}


/* ----------------------------------------
   11. NEXT & PREVIOUS IMAGE
---------------------------------------- */

function changeProjectImage(direction) {
    if (!currentProject) return;

    const totalImages = currentProject.images.length;

    if (totalImages <= 1) return;

    currentImageIndex =
        (currentImageIndex + direction + totalImages) % totalImages;

    renderProjectGallery();
}


// Tombol foto sebelumnya
if (galleryPrev) {
    galleryPrev.addEventListener("click", () => {
        changeProjectImage(-1);
    });
}


// Tombol foto berikutnya
if (galleryNext) {
    galleryNext.addEventListener("click", () => {
        changeProjectImage(1);
    });
}


/* ----------------------------------------
   12. KEYBOARD GALLERY NAVIGATION
---------------------------------------- */

document.addEventListener("keydown", event => {
    if (!projectModal?.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        changeProjectImage(1);
    }

    if (event.key === "ArrowLeft") {
        changeProjectImage(-1);
    }
});


/* ----------------------------------------
   13. MOBILE GALLERY SWIPE
---------------------------------------- */

const galleryMain = document.querySelector(
    ".project-gallery-main"
);

let touchStartX = 0;
let touchEndX = 0;

if (galleryMain) {
    galleryMain.addEventListener("touchstart", event => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    galleryMain.addEventListener("touchend", event => {
        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {
            if (difference > 0) {
                changeProjectImage(1);
            } else {
                changeProjectImage(-1);
            }
        }
    }, { passive: true });
}


/* ========================================
   BLOOMING GARDEN LOADER
   Muncul sekali dalam satu sesi tab
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("garden-loader");

    if (!loader) return;

    // Cek apakah loading sudah pernah muncul
    if (sessionStorage.getItem("gardenLoaderShown")) {
        loader.classList.add("loader-hidden");
        return;
    }

    // Simpan status loading
    sessionStorage.setItem("gardenLoaderShown", "true");

    // Tunggu halaman selesai dimuat
    window.addEventListener("load", () => {

        // Durasi minimal agar animasi terlihat
        setTimeout(() => {
            loader.classList.add("loader-hidden");
        }, 3200);

    });

});
