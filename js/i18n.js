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
    "Download": "Unduh",
    "Curriculum Vitae": "Daftar Riwayat Hidup",
    "Close image preview": "Tutup pratinjau gambar",
    "Previous image": "Gambar sebelumnya",
    "Next image": "Gambar berikutnya",
    "Image {current} of {total}": "Gambar {current} dari {total}",
    "Image thumbnails": "Thumbnail gambar",
    "Close CV preview": "Tutup pratinjau CV",
    "CV language": "Bahasa CV",
    "CV preview": "Pratinjau CV",
    "Open in new tab": "Buka di tab baru",
    "PDF preview may vary by browser. If it does not appear, open it in a new tab.":
      "Pratinjau PDF dapat berbeda tergantung peramban. Jika tidak muncul, buka di tab baru.",
    "Open menu": "Buka menu",
    "Close menu": "Tutup menu",
    "Switch to light mode": "Beralih ke mode terang",
    "Switch to dark mode": "Beralih ke mode gelap",
    "Toggle dark / light mode": "Ganti mode terang / gelap",
    "Switch language": "Ganti bahasa",
    "Scroll down to about section": "Gulir ke bagian tentang",
    "Introduction": "Perkenalan",
    "Career highlights": "Sorotan karier",
    "Social links": "Tautan sosial",
    "RF RifqiFai — Rifqi Fauzi Rahmadzani, home": "RF RifqiFai — Rifqi Fauzi Rahmadzani, beranda",
    "Rifqi Fauzi Rahmadzani — Software Engineer & Frontend Specialist":
      "Rifqi Fauzi Rahmadzani — Software Engineer & Spesialis Frontend",

    /* ---- Nav ---- */
    "About": "Tentang",
    "Skills": "Keahlian",
    "Experience": "Pengalaman",
    "Projects": "Proyek",
    "Education": "Pendidikan",
    "Contact": "Kontak",
    "Home": "Beranda",

    /* ---- Hero ---- */
    "Open to freelance and remote work": "Terbuka proyek freelance dan remote",
    "Practitioner": "Praktisi",
    "Academic": "Akademisi",
    "Hi, I'm": "Halo, saya",
    "View My Projects": "Lihat Proyek Saya",
    "View My Publications": "Lihat Publikasi Saya",
    "Years experience": "Tahun pengalaman",
    "Companies & institutions": "Perusahaan & institusi",
    "Core skill areas": "Bidang keahlian inti",
    "Software Engineer · Frontend Engineer · Web Application Development · Lecturer":
      "Software Engineer · Frontend Engineer · Pengembangan Aplikasi Web · Dosen",

    /* ---- About ---- */
    "About me": "Tentang saya",
    "Based in": "Berdomisili di",
    "Role": "Peran",
    "Software Engineer · Frontend Engineer · Lecturer":
      "Software Engineer · Frontend Engineer · Dosen",

    /* ---- Skills ---- */
    "The areas I work across: software engineering, frontend and PWA, e-commerce, integration and analytics, data, and teaching.":
      "Bidang yang saya tekuni: rekayasa perangkat lunak, frontend dan PWA, e-commerce, integrasi dan analitik, data, serta pengajaran.",
    "Software Engineering": "Rekayasa Perangkat Lunak",
    "Web Application Development": "Pengembangan Aplikasi Web",
    "Web Application Development": "Pengembangan Aplikasi Web",
    "API & GraphQL Integration": "Integrasi API & GraphQL",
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
    "Documentation, Testing & Teaching": "Dokumentasi, Pengujian & Pengajaran",
    "Technical Documentation, System Analysis, Software Testing":
      "Dokumentasi Teknis, Analisis Sistem, Pengujian Perangkat Lunak",
    "Technical Documentation": "Dokumentasi Teknis",
    "System Analysis": "Analisis Sistem",
    "Software Testing": "Pengujian Perangkat Lunak",
    "Academic Teaching": "Pengajaran Akademik",
    "Mentoring": "Pembimbingan",
    "Team Collaboration": "Kolaborasi Tim",

    /* ---- Experience ---- */
    "Professional roles, plus organizational and community involvement.":
      "Pengalaman profesional serta keterlibatan dalam organisasi & komunitas.",
    "Current": "Saat ini",
    "Past": "Sebelumnya",
    "Lecturer": "Dosen",
    "Vice Chairman": "Wakil Ketua",
    "Laboratory Assistant": "Asisten Laboratorium",
    "Regeneration Staff": "Staf Regenerasi",
    "Build and maintain e-commerce frontend applications with React, Next.js, and PWA.":
      "Membangun dan memelihara aplikasi frontend e-commerce dengan React, Next.js, dan PWA.",
    "Build frontend features and connect them to backend services through GraphQL, APIs, Magento 2, CMS, payment gateways, and third-party systems.":
      "Membangun fitur frontend dan menghubungkannya ke layanan backend melalui GraphQL, API, Magento 2, CMS, payment gateway, dan sistem pihak ketiga.",
    "Debug frontend, API, rendering, hydration, and integration issues down to root cause.":
      "Menelusuri isu frontend, API, rendering, hydration, dan integrasi sampai ke akar masalahnya.",
    "Improve application performance while working with cross-functional teams through Git workflows, code reviews, and release management.":
      "Meningkatkan performa aplikasi, berkolaborasi dengan tim lintas fungsi melalui alur kerja Git, code review, dan manajemen rilis.",
    "Teach information technology and software development courses and practical sessions, tying academic concepts to industry practice.":
      "Memberikan kuliah dan sesi praktikum di bidang teknologi informasi dan pengembangan perangkat lunak, menghubungkan konsep akademik dengan praktik industri.",
    "Prepare course materials, assignments, and project-based exercises, and guide students through programming, system design, and application development.":
      "Menyusun materi kuliah, tugas, dan latihan berbasis proyek, serta membimbing mahasiswa dalam pemrograman, desain sistem, dan pengembangan aplikasi.",
    "Contribute to academic research and scientific writing, and publish scholarly articles.":
      "Terlibat dalam penelitian akademik dan penulisan ilmiah, termasuk menyusun dan menerbitkan artikel.",
    "Developed and maintained web applications and e-commerce solutions, building reusable frontend components from business and technical requirements.":
      "Mengembangkan dan memelihara aplikasi web serta solusi e-commerce, membangun komponen frontend yang dapat digunakan kembali berdasarkan kebutuhan bisnis dan teknis.",
    "Implemented and customized Magento 2 features, integrating applications with backend services, GraphQL, APIs, CMS, payment systems, and third-party platforms.":
      "Mengimplementasikan dan menyesuaikan fitur Magento 2, mengintegrasikan aplikasi dengan layanan backend, GraphQL, API, CMS, sistem pembayaran, dan platform pihak ketiga.",
    "Worked on core e-commerce functionality: product catalogs, checkout, customer features, payment methods, and analytics tracking with Google Tag Manager and GA4.":
      "Menangani fungsi e-commerce utama: katalog produk, checkout, fitur pelanggan, metode pembayaran, dan pelacakan analitik dengan Google Tag Manager dan GA4.",
    "Debugged, refactored, and tuned performance to keep applications stable, scalable, and reliable.":
      "Melakukan debugging, refactoring, dan optimasi performa agar aplikasi tetap stabil, skalabel, dan andal.",
    "Worked with development teams through Git workflows, pull requests, code reviews, and deployments.":
      "Berkolaborasi dengan tim pengembangan melalui alur kerja Git, pull request, code review, dan proses deployment.",
    "Implemented frontend interfaces from design and application requirements.":
      "Mengimplementasikan antarmuka frontend berdasarkan desain dan kebutuhan aplikasi.",
    "Built responsive pages for different screen sizes and devices.":
      "Mengembangkan halaman responsif untuk berbagai ukuran layar dan perangkat.",
    "Turned UI/UX concepts into working web interfaces.":
      "Menerjemahkan konsep UI/UX menjadi antarmuka web yang fungsional.",
    "Mentored members in game development and gave technical guidance on programming and software development.":
      "Membimbing anggota dalam kegiatan pengembangan game serta memberikan panduan teknis terkait pemrograman dan pengembangan perangkat lunak.",
    "Handled organizational management, student activities, program planning, and coordination for the Informatics student association.":
      "Menangani manajemen organisasi, kegiatan mahasiswa, perencanaan program, dan koordinasi di lingkungan himpunan mahasiswa Informatika.",
    "Assisted students during laboratory sessions and gave technical guidance on programming and IT coursework.":
      "Membantu mahasiswa selama sesi praktikum laboratorium dan memberikan panduan teknis dalam kegiatan pemrograman dan teknologi informasi.",
    "Supported member regeneration and student development, coordinating and running organizational programs.":
      "Mendukung regenerasi anggota dan pengembangan mahasiswa, termasuk koordinasi dan pelaksanaan program organisasi.",
    "Web Development": "Pengembangan Web",
    "Programming": "Pemrograman",
    "Analytics & Tracking": "Analitik & Pelacakan",

    /* ---- Projects ---- */
    "What I've Built": "Saya Pernah Membuat",
    "Selected projects and systems I've built or contributed to.":
      "Proyek dan sistem pilihan yang pernah saya bangun atau terlibat dalam pengembangan.",
    "Academic Systems": "Sistem Akademik",
    "Worked on Nick Scali Australia's e-commerce site, built on a headless architecture with Contentful CMS, React PWA, and GraphQL.":
      "Mengerjakan situs e-commerce Nick Scali Australia yang dibangun dengan arsitektur headless menggunakan Contentful CMS, React PWA, dan GraphQL.",
    "Customized League World's Shopify storefront, covering storefront features, product catalog management, and third-party integrations.":
      "Menyesuaikan storefront Shopify League World: fitur storefront, manajemen katalog produk, dan integrasi pihak ketiga.",
    "Developed and customized MODENA's storefront on Magento 2 with the Hyvä theme, focusing on responsive layouts and frontend performance.":
      "Mengembangkan dan menyesuaikan storefront MODENA di Magento 2 dengan tema Hyvä, dengan fokus pada tata letak responsif dan performa frontend.",
    "Built and maintained Batikkeris' PWA storefront with Next.js and a headless Magento GraphQL API, covering catalog, checkout, i18n, offline support, and multi-environment deployment with Docker and Jenkins.":
      "Membangun dan memelihara storefront PWA Batikkeris dengan Next.js dan headless Magento GraphQL API, mencakup katalog, checkout, i18n, dukungan offline, serta deployment multi-lingkungan dengan Docker dan Jenkins.",
    "Contributed to Klamby's Magento 2 storefront with the Hyvä theme, using Tailwind CSS and Alpine.js for responsive layouts and fast page delivery.":
      "Berkontribusi pada storefront Magento 2 Klamby dengan tema Hyvä, menggunakan Tailwind CSS dan Alpine.js untuk tata letak responsif dan halaman yang cepat.",
    "Developed and customized ERHA Store's Magento 2 Luma storefront, using LESS, jQuery, and KnockoutJS for responsive layouts and interactive shopping features.":
      "Mengembangkan dan menyesuaikan storefront Magento 2 Luma ERHA Store, menggunakan LESS, jQuery, dan KnockoutJS untuk tata letak responsif dan fitur belanja interaktif.",
    "Visit Site": "Kunjungi Situs",
    "Computer-Based Testing (CBT)": "Tes Berbasis Komputer (CBT)",
    "Computer-based testing platform with an admin dashboard for exam creation, question banks, participant registration, and result analytics. During a timed test the exam engine runs fullscreen, turns on camera proctoring, applies tab-switch penalties, and auto-saves progress.":
      "Platform ujian berbasis komputer dengan dasbor admin untuk membuat ujian, mengelola bank soal, mendaftarkan peserta, dan menganalisis hasil. Saat ujian berlangsung, mesin ujian berjalan fullscreen, menyalakan proctoring kamera, memberi penalti saat berpindah tab, dan menyimpan progres otomatis.",
    "More projects on GitHub": "Proyek lain di GitHub",
    "Academic Information System (SIAKAD)": "Sistem Informasi Akademik (SIAKAD)",
    "Multi-role academic information system. Faculty admins manage master data, lecturers, rooms, course registration (KRS), internships (KP), theses, and user accounts. Lecturers handle supervision, attendance, LMS content, materials, grading, and assignments. Students get a dashboard, AI advisor, biodata, grade reports (KHS), transcripts, schedules, attendance, assignments, and data exports.":
      "SIAKAD multi-peran. Admin fakultas mengelola data induk, dosen, ruangan, KRS, kerja praktik, skripsi, dan pengguna. Dosen menangani bimbingan, presensi, LMS, materi, penilaian, dan tugas. Mahasiswa mengakses dasbor, AI advisor, biodata, KHS, transkrip, jadwal, presensi, tugas, materi, kerja praktik, dan ekspor data.",
    "Student Admission System (PMB)": "Sistem Penerimaan Mahasiswa Baru (PMB)",
    "Admission system for new students. Admins set up programs and quotas, verify documents, validate payments, publish announcements, and set acceptance status. Applicants register, complete forms, upload documents, submit payment proofs, and track their application status.":
      "Sistem penerimaan mahasiswa baru. Admin menyiapkan program dan kuota, memverifikasi dokumen, memvalidasi pembayaran, menerbitkan pengumuman, dan menetapkan status kelulusan. Calon mahasiswa mendaftar, mengisi formulir, mengunggah dokumen, mengirim bukti pembayaran, dan memantau status pendaftaran.",
    "View My GitHub": "Lihat GitHub Saya",

    /* ---- Education ---- */
    "How it started.": "Fondasi awal karier saya.",
    "Master of Information Technology": "Magister Teknologi Informasi",
    "Focus: intelligent systems, pervasive computing, and applied technology research.":
      "Fokus: sistem cerdas, komputasi pervasive, dan penelitian teknologi terapan.",
    "Bachelor of Informatics": "Sarjana Informatika",
    "Focus: software engineering, programming, information systems, databases, and web application development.":
      "Fokus: rekayasa perangkat lunak, pemrograman, sistem informasi, basis data, dan pengembangan aplikasi web.",

    /* ---- Contact / footer ---- */
    "Rifqi Fauzi Rahmadzani. Built with": "Rifqi Fauzi Rahmadzani. Dibuat dengan",
    "and lots of coffee.": "dan banyak kopi.",
    "I'm open to freelance projects and remote roles. If you have something in mind — or just want to say hi — email is the fastest way to reach me.":
      "Saya terbuka untuk proyek freelance dan peran remote. Kalau ada peluang atau sekadar ingin menyapa, email adalah cara tercepat menghubungi saya."
  };

  /* Blocks that contain markup — keyed semantically, both languages stored. */
  var BLOCKS = {
    en: {
      "hero.sub":
        '<strong>Software Engineer and Frontend Engineer</strong> who also teaches as a <strong>Lecturer</strong> in Informatics. I build and maintain web appications such as e-commerce platforms and academic systems, working mainly in React, Next.js, Laravel, Magento 2, and GraphQL.',
      "about.title":
        'Software engineering <span class="gradient-text">and lecturer</span>',
      // "about.subtitle":
      //   'I build web applications across e-commerce and academic systems, and I teach software engineering. Industry work keeps the teaching current; teaching keeps the fundamentals sharp.',
      "about.p1":
        'I build and maintain web applications such as e-commerce platforms and academic systems using React, Next.js, Laravel, Magento 2, PWA, GraphQL, and Shopify, along with the third-party services each one depends on. I also teach in the Informatics Department.',
      "about.p2":
        'Most of my work sits between a business requirement and a working release: understanding the requirement, shaping the technical approach, then carrying it through implementation, debugging, performance work, deployment, and maintenance.',
      "about.p3":
        'Alongside industry work, I lecture in higher education and bring day-to-day engineering practice into the classroom.',
      "skills.title":
        'My <span class="gradient-text">toolkit</span>',
      "experience.title":
        'Where I\'ve <span class="gradient-text">worked</span>',
      "projects.title":
        'Featured <span class="gradient-text">projects</span>',
      "education.title":
        'My educational <span class="gradient-text">background</span>',
      "cta.title":
        'Let\'s <span class="gradient-text">collaborate</span>'
    },
    id: {
      "hero.sub":
        '<strong>Software Engineer dan Frontend Engineer</strong> yang juga mengajar sebagai <strong>Dosen</strong> Informatika. Saya membangun dan memelihara aplikasi web seperti platform e-commerce dan sistem akademik, dengan React, Next.js, Laravel, Magento 2, dan GraphQL.',
      "about.title":
        'Software engineer <span class="gradient-text">dan dosen</span>',
      // "about.subtitle":
      //   'Saya mengembangkan aplikasi web, platform e-commerce maupun sistem akademik, sekaligus mengajar Rekayasa Perangkat Lunak, dengan mengintegrasikan pengalaman industri ke dalam pembelajaran agar tetap relevan dan berlandaskan prinsip-prinsip dasar teknik.',
      "about.p1":
        'Saya membangun serta memelihara aplikasi web seperti platform e-commerce dan sistem akademik dengan React, Next.js, Laravel, Magento 2, PWA, GraphQL, dan Shopify, serta layanan pihak ketiga yang dibutuhkan masing-masing sistem. Selain itu, saya juga mengajar di bidang teknologi informasi.',
      "about.p2":
        'Sebagian besar pekerjaan saya berada di antara kebutuhan bisnis dan rilis yang berjalan: memahami kebutuhan, menyusun pendekatan teknis, lalu mengawalnya sampai implementasi, debugging, optimasi performa, deployment, dan pemeliharaan.',
      "about.p3":
        'Di samping pekerjaan industri, saya mengajar di perguruan tinggi dan membawa praktik engineering sehari-hari ke dalam kelas.',
      "skills.title":
        '<span class="gradient-text">Toolkit</span> saya',
      "experience.title":
        'Saya pernah <span class="gradient-text">bekerja</span>',
      "projects.title":
        'Proyek <span class="gradient-text">pilihan</span>',
      "education.title":
        'Latar pendidikan <span class="gradient-text">saya</span>',
      "cta.title":
        'Mari <span class="gradient-text">berkolaborasi</span>'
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
            "Pengembangan Aplikasi Web",
            "Dosen"
          ]
        : [
            "Software Engineer",
            "Frontend Engineer",
            "Web Application Development",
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
