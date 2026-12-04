/* ==========================================================================
   Rifqi Fai — i18n (EN default / ID)
   - Text nodes are auto-translated: any visible text node whose trimmed
     English content exists as a key in TEXT_ID is swapped on language change.
   - Elements may opt in explicitly:
       data-i18n-html="key"  -> innerHTML comes from BLOCKS[lang][key]
       data-i18n-aria        -> aria-label is translated like a text node
       data-no-i18n          -> subtree is never touched
   - Add a new language by adding an entry to LANGS and a TEXT_<LANG> map.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "site-lang";
  var DEFAULT_LANG = "en";

  /* Indonesian translations, keyed by the exact English source text. */
  var TEXT_ID = {
    /* ---- Accessibility / chrome ---- */
    "Skip to content": "Lewati ke konten",
    "Primary": "Utama",
    "More navigation items": "Item navigasi lainnya",
    "More": "Lainnya",
    "Download CV": "Unduh CV",
    "Download Resume": "Unduh Resume",
    "Open menu": "Buka menu",
    "Close menu": "Tutup menu",
    "Switch to light mode": "Beralih ke mode terang",
    "Switch to dark mode": "Beralih ke mode gelap",
    "Switch language": "Ganti bahasa",
    "Scroll down to about section": "Gulir ke bagian tentang",
    "Introduction": "Perkenalan",
    "Career highlights": "Sorotan karier",
    "Social links": "Tautan sosial",
    "Rifqi Fauzi Rahmadzani — home": "Rifqi Fauzi Rahmadzani — beranda",
    "Rifqi Fauzi Rahmadzani — Software Engineer & Frontend Specialist":
      "Rifqi Fauzi Rahmadzani — Software Engineer & Spesialis Frontend",

    /* ---- Nav ---- */
    "Intro": "Perkenalan",
    "About": "Tentang",
    "Skills": "Keahlian",
    "Experience": "Pengalaman",
    "Projects": "Proyek",
    "Education": "Pendidikan",
    "Contact": "Kontak",
    "Home": "Beranda",

    /* ---- Hero ---- */
    "Looking for freelance or remote projects": "Mencari proyek freelance atau remote",
    "Practitioner": "Praktisi",
    "Academician": "Akademisi",
    "Hi, I'm": "Halo, saya",
    "View My Projects": "Lihat Proyek Saya",
    "View My Researches": "Lihat Penelitian Saya",
    "Years experience": "Tahun pengalaman",
    "Companies & institutions": "Perusahaan & institusi",
    "Core expertise areas": "Bidang keahlian inti",
    "Software Engineer · Frontend Engineer · Web & E-Commerce Technology · Lecturer":
      "Software Engineer · Frontend Engineer · Teknologi Web & E-Commerce · Dosen",

    /* ---- About ---- */
    "About me": "Tentang saya",
    "Based in": "Berdomisili di",
    "Role": "Peran",
    "Software Engineer · Frontend Engineer · Lecturer":
      "Software Engineer · Frontend Engineer · Dosen",

    /* ---- Skills ---- */
    "Core expertise across software engineering, frontend, e-commerce, integration, data, and education.":
      "Keahlian inti di bidang rekayasa perangkat lunak, frontend, e-commerce, integrasi, data, dan pendidikan.",
    "Software Engineering": "Rekayasa Perangkat Lunak",
    "Web Application Development, Frontend Engineering, E-Commerce Development":
      "Pengembangan Aplikasi Web, Rekayasa Frontend, Pengembangan E-Commerce",
    "Web Application Development": "Pengembangan Aplikasi Web",
    "Frontend Engineering": "Rekayasa Frontend",
    "E-Commerce Development": "Pengembangan E-Commerce",
    "API & GraphQL Integration": "Integrasi API & GraphQL",
    "Software Architecture & Component Design": "Arsitektur Perangkat Lunak & Desain Komponen",
    "Debugging & Performance Optimization": "Debugging & Optimasi Performa",
    "Technical Problem Solving": "Pemecahan Masalah Teknis",
    "Code Maintenance & Refactoring": "Pemeliharaan & Refactoring Kode",
    "Git & Collaborative Development": "Git & Pengembangan Kolaboratif",
    "Responsive Web Design": "Desain Web Responsif",
    "Progressive Web Application (PWA)": "Aplikasi Web Progresif (PWA)",
    "State Management": "Manajemen State",
    "Server-Side Rendering & Hydration": "Rendering Sisi Server & Hydration",
    "Component-Based Development": "Pengembangan Berbasis Komponen",
    "E-Commerce Technology": "Teknologi E-Commerce",
    "Checkout & Payment Integration": "Integrasi Checkout & Pembayaran",
    "Product & Catalog Experience": "Pengalaman Produk & Katalog",
    "CMS & Content Integration": "Integrasi CMS & Konten",
    "Third-Party Service Integration": "Integrasi Layanan Pihak Ketiga",
    "Integration & Analytics": "Integrasi & Analitik",
    "Marketing & Customer Event Tracking": "Pelacakan Event Marketing & Pelanggan",
    "Payment Gateway Integration": "Integrasi Payment Gateway",
    "External API Integration": "Integrasi API Eksternal",
    "Data & Technology": "Data & Teknologi",
    "Data Engineering, Data Analysis, Database Management":
      "Data Engineering, Analisis Data, Manajemen Database",
    "Data Engineering": "Rekayasa Data",
    "Data Analysis": "Analisis Data",
    "Database Management": "Manajemen Database",
    "Search Technology": "Teknologi Pencarian",
    "Basic Machine Learning & NLP": "Machine Learning & NLP Dasar",
    "Other": "Lainnya",
    "Technical Documentation, System Analysis, Software Testing":
      "Dokumentasi Teknis, Analisis Sistem, Pengujian Perangkat Lunak",
    "Technical Documentation": "Dokumentasi Teknis",
    "System Analysis": "Analisis Sistem",
    "Software Testing": "Pengujian Perangkat Lunak",
    "Academic Teaching": "Pengajaran Akademik",
    "Mentoring": "Pembimbingan",
    "Team Collaboration": "Kolaborasi Tim",

    /* ---- Experience ---- */
    "Professional experience and organizational & community involvement.":
      "Pengalaman profesional serta keterlibatan dalam organisasi & komunitas.",
    "Current": "Saat ini",
    "Past": "Lalu",
    "Lecturer": "Dosen",
    "Vice Chairman": "Wakil Ketua",
    "Laboratory Assistant": "Asisten Laboratorium",
    "Staff of Regeneration": "Staf Regenerasi",
    "Develop and maintain modern e-commerce frontend applications using React, Next.js, and PWA technologies.":
      "Mengembangkan dan memelihara aplikasi frontend e-commerce modern menggunakan React, Next.js, dan teknologi PWA.",
    "Implement frontend features and integrate backend services through GraphQL, APIs, Magento 2, CMS, payment gateways, and third-party systems.":
      "Mengimplementasikan fitur frontend dan mengintegrasikan layanan backend melalui GraphQL, API, Magento 2, CMS, payment gateway, dan sistem pihak ketiga.",
    "Perform debugging, troubleshooting, and root-cause analysis to resolve frontend, API, rendering, hydration, and integration issues.":
      "Melakukan debugging, troubleshooting, dan analisis akar masalah untuk menyelesaikan isu frontend, API, rendering, hydration, dan integrasi.",
    "Optimize application performance and user experience while collaborating with cross-functional teams through Git-based workflows, code reviews, and release management.":
      "Mengoptimalkan performa aplikasi dan pengalaman pengguna sambil berkolaborasi dengan tim lintas fungsi melalui alur kerja berbasis Git, code review, dan manajemen rilis.",
    "Deliver lectures and practical sessions in information technology and software development, connecting academic concepts with real-world industry practices.":
      "Memberikan kuliah dan sesi praktikum di bidang teknologi informasi dan pengembangan perangkat lunak, menghubungkan konsep akademik dengan praktik industri nyata.",
    "Develop learning materials, assignments, practical exercises, and project-based learning activities while guiding students in programming, system design, and application development.":
      "Mengembangkan materi pembelajaran, tugas, latihan praktikum, dan kegiatan pembelajaran berbasis proyek sambil membimbing mahasiswa dalam pemrograman, desain sistem, dan pengembangan aplikasi.",
    "Actively participate in academic research and scientific writing, including developing, publishing, and contributing to scholarly articles and other scientific publications.":
      "Aktif berpartisipasi dalam penelitian akademik dan penulisan ilmiah, termasuk mengembangkan, menerbitkan, dan berkontribusi pada artikel ilmiah serta publikasi ilmiah lainnya.",
    "Develop and maintain web applications and e-commerce solutions, building reusable frontend components based on business and technical requirements.":
      "Mengembangkan dan memelihara aplikasi web serta solusi e-commerce, membangun komponen frontend yang dapat digunakan kembali berdasarkan kebutuhan bisnis dan teknis.",
    "Implement and customize Magento 2 features, integrating applications with backend services, GraphQL, APIs, CMS, payment systems, and third-party platforms.":
      "Mengimplementasikan dan menyesuaikan fitur Magento 2, mengintegrasikan aplikasi dengan layanan backend, GraphQL, API, CMS, sistem pembayaran, dan platform pihak ketiga.",
    "Support key e-commerce functionalities, including product catalogs, checkout, customer features, payment methods, and analytics tracking using Google Tag Manager and GA4.":
      "Mendukung fungsionalitas e-commerce utama, termasuk katalog produk, checkout, fitur pelanggan, metode pembayaran, dan pelacakan analitik menggunakan Google Tag Manager dan GA4.",
    "Perform debugging, troubleshooting, code refactoring, and performance improvements to ensure application stability, scalability, and reliability.":
      "Melakukan debugging, troubleshooting, refactoring kode, dan peningkatan performa untuk memastikan stabilitas, skalabilitas, dan keandalan aplikasi.",
    "Collaborate with development teams through Git workflows, pull requests, code reviews, and deployment processes.":
      "Berkolaborasi dengan tim pengembangan melalui alur kerja Git, pull request, code review, dan proses deployment.",
    "Implement frontend interfaces based on design and application requirements.":
      "Mengimplementasikan antarmuka frontend berdasarkan desain dan kebutuhan aplikasi.",
    "Develop responsive web pages for different screen sizes and devices.":
      "Mengembangkan halaman web responsif untuk berbagai ukuran layar dan perangkat.",
    "Translate UI/UX concepts into functional web interfaces.":
      "Menerjemahkan konsep UI/UX menjadi antarmuka web yang fungsional.",
    "Mentored members in game development activities and provided technical guidance related to programming and software development.":
      "Membimbing anggota dalam kegiatan pengembangan game serta memberikan panduan teknis terkait pemrograman dan pengembangan perangkat lunak.",
    "Contributed to organizational management, student activities, program planning, coordination, and communication within the Informatics student association.":
      "Berkontribusi dalam manajemen organisasi, kegiatan mahasiswa, perencanaan program, koordinasi, dan komunikasi di lingkungan himpunan mahasiswa Informatika.",
    "Assisted students during practical laboratory sessions and provided technical guidance in programming and information technology-related activities.":
      "Membantu mahasiswa selama sesi praktikum laboratorium dan memberikan panduan teknis dalam kegiatan pemrograman dan teknologi informasi.",
    "Supported student development and regeneration activities, including coordination and implementation of organizational programs.":
      "Mendukung kegiatan pengembangan dan regenerasi mahasiswa, termasuk koordinasi dan pelaksanaan program organisasi.",
    "Web Development": "Pengembangan Web",
    "Programming": "Pemrograman",
    "Analytics & Tracking": "Analitik & Pelacakan",

    /* ---- Projects ---- */
    "What I’ve Built": "Yang Telah Saya Bangun",
    "Core strengths behind my work.": "Kekuatan inti di balik karya saya.",
    "Ecommerce Technology": "Teknologi E-Commerce",
    "Contributed to developing Nick Scali Australia's e-commerce website using a headless architecture with Contentful CMS, React PWA, and GraphQL to deliver dynamic, scalable, and seamless shopping experiences.":
      "Berkontribusi dalam pengembangan situs e-commerce Nick Scali Australia menggunakan arsitektur headless dengan Contentful CMS, React PWA, dan GraphQL untuk menghadirkan pengalaman belanja yang dinamis, skalabel, dan mulus.",
    "Customized League World's e-commerce website using Shopify, implementing storefront features, product catalog management, shopping experiences, and integrations to support online retail operations.":
      "Menyesuaikan situs e-commerce League World menggunakan Shopify, mengimplementasikan fitur storefront, manajemen katalog produk, pengalaman belanja, dan integrasi untuk mendukung operasional ritel online.",
    "Developed and customized MODENA's e-commerce website using Magento 2 and Hyvä Theme, building responsive storefront experiences and optimizing frontend performance and user experience.":
      "Mengembangkan dan menyesuaikan situs e-commerce MODENA menggunakan Magento 2 dan Hyvä Theme, membangun pengalaman storefront yang responsif serta mengoptimalkan performa frontend dan pengalaman pengguna.",
    "Developed and maintained Batikkeris' e-commerce PWA storefront using Next.js and headless Magento GraphQL API, implementing catalog, checkout, i18n, offline support, plus Docker/Jenkins multi-environment deployment.":
      "Mengembangkan dan memelihara storefront PWA e-commerce Batikkeris menggunakan Next.js dan headless Magento GraphQL API, mengimplementasikan katalog, checkout, i18n, dukungan offline, serta deployment multi-lingkungan dengan Docker/Jenkins.",
    "Contributed to the development and customization of Klamby’s e-commerce platform using Magento 2 with Hyvä Theme, leveraging Tailwind CSS and Alpine.js to build responsive, high-performance storefront experiences.":
      "Berkontribusi pada pengembangan dan penyesuaian platform e-commerce Klamby menggunakan Magento 2 dengan Hyvä Theme, memanfaatkan Tailwind CSS dan Alpine.js untuk membangun pengalaman storefront yang responsif dan berkinerja tinggi.",
    "Developed and customized ERHA Store's e-commerce storefront using Magento 2 Luma, leveraging LESS, jQuery, and KnockoutJS to implement responsive interfaces and interactive shopping features.":
      "Mengembangkan dan menyesuaikan storefront e-commerce ERHA Store menggunakan Magento 2 Luma, memanfaatkan LESS, jQuery, dan KnockoutJS untuk mengimplementasikan antarmuka responsif dan fitur belanja interaktif.",
    "Visit Site": "Kunjungi Situs",
    "Academic System": "Sistem Akademik",
    "Computer Based Test": "Tes Berbasis Komputer",
    "Computer-based testing platform featuring admin dashboard for exam creation, question bank management, participant registration, and result analytics. Secure exam engine enforces fullscreen, camera proctoring, tab-switch penalties, auto-save, and manual progress saving during timed assessments.":
      "Platform ujian berbasis komputer dengan dasbor admin untuk pembuatan ujian, manajemen bank soal, registrasi peserta, dan analitik hasil. System ujian yang memiliki tampilan fullscreen, proctoring kamera, penalti saat ganti tab, auto-save, dan simpan manual selama ujian berwaktu.",
    "More contribution on GitHub": "Kontribusi lain di GitHub",
    "Academic Information System": "Sistem Informasi Akademik",
    "SIAKAD multi-role: Superadmin/Admin Faculty manage master data, lecturers, rooms, KRS, KP, thesis, users. Lecturers handle guidance, attendance, LMS, materials, grading, presence, tasks. Students access dashboard, AI advisor, biodata, KHS, transcript, schedule, attendance, tasks, materials, KP, export.":
      "SIAKAD multi-role: Superadmin/Admin Fakultas kelola master data, dosen, ruangan, KRS, KP, skripsi, user. Dosen handle bimbingan, kehadiran, LMS, materi, penilaian, presensi, tugas. Mahasiswa akses dashboard, AI advisor, biodata, KHS, transkrip, jadwal, presensi, tugas, materi, KP, export.",
      "Student Admission System": "Sistem Penerimaan Mahasiswa Baru",
      "PMB system manages new student admissions. Admins configure programs, quotas, verify documents, validate payments, publish announcements, set acceptance status. Students register, fill forms, upload documents, submit payment proofs, track application status, view announcements.":
      "Sistem PMB mengelola penerimaan mahasiswa baru. Admin mengatur program, kuota, verifikasi dokumen, validasi pembayaran, publikasi pengumuman, menetapkan status diterima. Mahasiswa mendaftar, mengisi formulir, mengunggah dokumen, mengirim bukti pembayaran, melacak status aplikasi, melihat pengumuman.",
    "Explore More": "Jelajahi Selengkapnya",

    /* ---- Education ---- */
    "The foundation that got me started.": "Fondasi yang memulai perjalanan saya.",
    "Master of Information Technology": "Magister Teknologi Informasi",
    "Focus: Information Technology, intelligent systems, pervasive computing, and technology research.":
      "Fokus: Teknologi Informasi, sistem cerdas, pervasive computing, dan penelitian teknologi.",
    "Bachelor of Informatics": "Sarjana Informatika",
    "Focus: software engineering, programming, information systems, databases, and web application development.":
      "Fokus: rekayasa perangkat lunak, pemrograman, sistem informasi, basis data, dan pengembangan aplikasi web.",

    /* ---- Contact / footer ---- */
    "Rifqi Fauzi Rahmadzani. Built with": "Rifqi Fauzi Rahmadzani. Dibuat dengan",
    "and lots of coffee.": "dan banyak kopi.",
    "I'm currently open to freelance projects or remote roles. If you have an opportunity or just want to say hi — my inbox is always open.":
      "Saya saat ini terbuka untuk proyek freelance atau peran remote. Jika Anda memiliki peluang atau hanya ingin menyapa — kotak masuk saya selalu terbuka."
  };

  /* Blocks that contain markup — keyed semantically, both languages stored. */
  var BLOCKS = {
    en: {
      "hero.sub":
        '<strong>Software Engineer, Frontend Engineer, and E-Commerce Technology Specialist</strong> — also serving as a <strong>Lecturer</strong>. Interested in building reliable digital products, solving complex engineering problems, developing scalable web applications, and sharing practical technology knowledge through education and mentoring.',
      "about.title":
        'Turning ideas into <span class="gradient-text">digital products</span>',
      "about.subtitle":
        'Passionate about building scalable software, solving complex technical challenges, enhancing user experience, and bridging industry practice with academic knowledge.',
      "about.p1":
        'Software Engineer and Lecturer with extensive experience in <strong>web application development, frontend engineering, e-commerce platforms, and software engineering education</strong>. Experienced in building and maintaining modern web applications using <strong>React, Next.js, Magento 2, PWA, GraphQL, Shopify, and various third-party integrations</strong>.',
      "about.p2":
        'Strong interest in developing scalable and maintainable software, solving complex technical problems, improving user experience, and integrating business requirements with reliable technical solutions. Experienced in working across the software development lifecycle, from analyzing requirements and designing solutions to implementation, debugging, optimization, deployment, and maintenance.',
      "about.p3":
        'Alongside professional software engineering, actively involved in higher education as a lecturer, combining practical industry experience with academic knowledge in software development, information technology, and computing.',
      "skills.title":
        'My <span class="gradient-text">toolkit</span>',
      "experience.title":
        'Where I\'ve <span class="gradient-text">worked</span>',
      "projects.title":
        'Featured <span class="gradient-text">projects</span>',
      "education.title":
        'My <span class="gradient-text">background</span>',
      "cta.title":
        'Let\'s build something <span class="gradient-text">great together</span>'
    },
    id: {
      "hero.sub":
        '<strong>Software Engineer, Frontend Engineer, dan Spesialis Teknologi E-Commerce</strong> — sekaligus menjabat sebagai <strong>Dosen</strong>. Tertarik membangun produk digital yang andal, memecahkan masalah rekayasa yang kompleks, mengembangkan aplikasi web yang skalabel, serta berbagi pengetahuan teknologi praktis melalui pendidikan dan mentoring.',
      "about.title":
        'Mengubah ide menjadi <span class="gradient-text">produk digital</span>',
      "about.subtitle":
        'Antusias dalam membangun perangkat lunak yang skalabel, menyelesaikan tantangan teknis yang kompleks, meningkatkan pengalaman pengguna, serta menjembatani praktik industri dengan pengetahuan akademis.',
      "about.p1":
        'Software Engineer dan Dosen dengan pengalaman luas di bidang <strong>pengembangan aplikasi web, rekayasa frontend, platform e-commerce, dan pendidikan rekayasa perangkat lunak</strong>. Berpengalaman membangun dan memelihara aplikasi web modern menggunakan <strong>React, Next.js, Magento 2, PWA, GraphQL, Shopify, dan berbagai integrasi pihak ketiga</strong>.',
      "about.p2":
        'Minat yang kuat dalam mengembangkan perangkat lunak yang skalabel dan mudah dipelihara, memecahkan masalah teknis yang kompleks, meningkatkan pengalaman pengguna, serta mengintegrasikan kebutuhan bisnis dengan solusi teknis yang andal. Berpengalaman bekerja di seluruh siklus pengembangan perangkat lunak, mulai dari analisis kebutuhan dan perancangan solusi hingga implementasi, debugging, optimasi, deployment, dan pemeliharaan.',
      "about.p3":
        'Di samping pekerjaan sebagai software engineer, aktif terlibat dalam pendidikan tinggi sebagai dosen, memadukan pengalaman industri praktis dengan pengetahuan akademik di bidang pengembangan perangkat lunak, teknologi informasi, dan informatika.',
      "skills.title":
        '<span class="gradient-text">Toolkit</span> andalan saya',
      "experience.title":
        'Saya pernah <span class="gradient-text">bekerja</span>',
      "projects.title":
        'Proyek <span class="gradient-text">unggulan</span>',
      "education.title":
        '<span class="gradient-text">Latar belakang</span> saya',
      "cta.title":
        'Mari wujudkan sesuatu yang <span class="gradient-text">hebat bersama</span>'
    }
  };

  var LANGS = ["en", "id"];
  var lang = DEFAULT_LANG;
  var bindings = [];
  var listeners = [];
  var origTitle = "";

  function tr(en) {
    if (lang === "en") return en;
    return TEXT_ID[en] || en;
  }

  function block(key) {
    var pack = BLOCKS[lang] || BLOCKS.en;
    return pack[key] != null ? pack[key] : (BLOCKS.en[key] != null ? BLOCKS.en[key] : key);
  }

  /* ---------- Binding collection (run once) ---------- */
  var SKIP_SELECTOR =
    "script, style, svg, canvas, noscript, .marquee, #typed, " +
    "[data-no-i18n], [data-i18n], [data-i18n-html]";

  function collect(root) {
    // HTML blocks
    var htmlEls = root.querySelectorAll("[data-i18n-html]");
    for (var i = 0; i < htmlEls.length; i++) {
      var el = htmlEls[i];
      bindings.push({
        type: "html",
        el: el,
        key: el.getAttribute("data-i18n-html") || null,
        orig: el.innerHTML
      });
    }

    // Explicit whole-text overrides + aria labels
    var marked = root.querySelectorAll("[data-i18n], [data-i18n-aria]");
    for (var j = 0; j < marked.length; j++) {
      var m = marked[j];
      if (m.hasAttribute("data-i18n")) {
        bindings.push({
          type: "textContent",
          el: m,
          en: m.getAttribute("data-i18n") || m.textContent.trim()
        });
      }
      if (m.hasAttribute("data-i18n-aria")) {
        bindings.push({
          type: "aria",
          el: m,
          en: m.getAttribute("aria-label") || ""
        });
      }
    }

    // Auto text nodes
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      var raw = node.nodeValue;
      var trimmed = raw.trim();
      var idx = raw.indexOf(trimmed);
      bindings.push({
        type: "text",
        node: node,
        en: trimmed,
        prefix: raw.slice(0, idx),
        suffix: raw.slice(idx + trimmed.length)
      });
    }
  }

  function applyBindings() {
    for (var i = 0; i < bindings.length; i++) {
      var b = bindings[i];
      if (b.type === "text") {
        b.node.nodeValue = b.prefix + tr(b.en) + b.suffix;
      } else if (b.type === "html") {
        b.el.innerHTML = b.key ? block(b.key) : (lang === "en" ? b.orig : b.orig);
      } else if (b.type === "textContent") {
        b.el.textContent = tr(b.en);
      } else if (b.type === "aria") {
        b.el.setAttribute("aria-label", tr(b.en));
      }
    }
  }

  /* ---------- Public API ---------- */
  function setLang(next, persist) {
    next = LANGS.indexOf(next) !== -1 ? next : DEFAULT_LANG;
    if (next === lang && !persist) {
      applyChrome();
      return;
    }
    lang = next;
    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
    document.documentElement.lang = lang;
    if (!origTitle) origTitle = document.title;
    document.title = tr(origTitle);
    applyBindings();
    applyChrome();
    for (var i = 0; i < listeners.length; i++) listeners[i](lang);
  }

  function applyChrome() {
    var toggles = document.querySelectorAll("[data-lang-set]");
    for (var i = 0; i < toggles.length; i++) {
      var on = toggles[i].getAttribute("data-lang-set") === lang;
      toggles[i].classList.toggle("active", on);
      toggles[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    var group = document.getElementById("langToggle");
    if (group) group.setAttribute("aria-label", tr("Switch language"));
  }

  function wireToggle() {
    var group = document.getElementById("langToggle");
    if (!group) return;
    var btns = group.querySelectorAll("[data-lang-set]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        setLang(this.getAttribute("data-lang-set"));
      });
    }
  }

  function init() {
    var stored = DEFAULT_LANG;
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (LANGS.indexOf(s) !== -1) stored = s;
    } catch (e) {}
    collect(document.body);
    wireToggle();
    setLang(stored, false);
  }

  window.I18N = {
    get lang() { return lang; },
    t: tr,
    setLang: setLang,
    phrases: function () {
      return lang === "id"
        ? [
            "Software Engineer",
            "Frontend Engineer",
            "Teknologi Web & E-Commerce",
            "Dosen"
          ]
        : [
            "Software Engineer",
            "Frontend Engineer",
            "Web & E-Commerce Technology",
            "Lecturer"
          ];
    },
    onChange: function (fn) { listeners.push(fn); }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
