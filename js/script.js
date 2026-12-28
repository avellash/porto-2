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
        footerMade: 'Dibuat dengan ♡ oleh Avella',
        footerCopyright: '© 2026 Hak Cipta Dilindungi.'
    }
};


// Mengambil tombol dan elemen yang memiliki atribut terjemahan
const languageButtons = document.querySelectorAll('.language-btn');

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

// Menerapkan bahasa saat halaman pertama kali dibuka
setLanguage(savedLanguage);
