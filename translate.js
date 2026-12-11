(() => {
  const PAGE = {
    "Home": "Beranda", "About Me": "Tentang Saya", "Experience": "Pengalaman",
    "Projects": "Proyek", "Contact": "Kontak",
    "Hello! I’m Rio Dwi Chandra.": "Halo! Saya <b>Rio Dwi Chandra</b>.",
    "Computer Science student at BINUS": "Mahasiswa <b>Computer Science</b> di BINUS @Alam Sutera dengan fondasi kuat di <b>pemrosesan data dan database</b>.",
    "My Contacts!": "Kontak Saya!", "My Contacts": "Kontak Saya", "My CV": "CV Saya",

    // about
    "I’m a Computer Science student": "Saya mahasiswa Computer Science dan Part-Time Asisten Lab!",
    "I have experience in": "Saya berpengalaman dengan Python, R, C, C#, Java, MySQL, PowerBI, Tableau, Pentaho, Airflow, Linux",
    "I am interested in data processing and data engineering, especially building pipelines that turn messy data into clean, well-structured databases.": "Saya tertarik pada bidang pemrosesan data dan data engineering, terutama dalam merancang alur data (pipeline) untuk mengubah data yang berantakan menjadi database yang rapi dan terstruktur.",
    "I have experience working with several programming and query languages, including Python, R, C, C#, Java, and SQL (via MySQL).": "Saya memiliki pengalaman menggunakan sejumlah bahasa pemrograman dan query, di antaranya Python, R, C, C#, Java, serta SQL (melalui MySQL).",
    "I am also experienced with various data applications, platforms, and operating systems, such as Power BI, Tableau, Pentaho, Airflow, MySQL, and Linux.": "Saya juga berpengalaman mengoperasikan berbagai aplikasi pengolah data, platform, dan sistem operasi seperti Power BI, Tableau, Pentaho, Airflow, MySQL, dan Linux.",

    // section headings
    "Work Experience": "Pengalaman Kerja",
    "Organizational Experience": "Pengalaman Organisasi",

    // titles
    "Part-Time Lab Software BINUS": "Asisten Lab Software Part-Time BINUS @Alam Sutera",
    "Retail Database Redesign": "Perancangan Ulang Database Ritel",
    "EquiHire: Recruitment Platform": "EquiHire: Platform Rekrutmen",
    "California Real Estate Data Pipeline": "Pipeline Data Real Estate California",
    "Employee Attrition Dashboard": "Dasbor Attrition Karyawan",
    "HR Attrition Analysis & Prediction": "Analisis &amp; Prediksi Attrition SDM",

    // dates
    "July - December 2022": "Juli - Desember 2022",
    "February 2025 - Current": "Februari 2025 - Sekarang",
    "January 2025 - Current": "Januari 2025 - Sekarang",

    // descriptions
    "Spent six months": "Selama enam bulan saya bekerja di tim studio dan operasional jaringan sebuah penyedia TV kabel dan internet fiber. Saya mengonfigurasi perangkat jaringan (router MikroTik, access point ZTE), menangani pengalamatan IP, DHCP, dan pengaturan DNS, serta back-up dan konfigurasi perangkat. Saya juga memelihara log kualitas sinyal mingguan untuk 64 channel TV dan mengorganisasi berkas media pada server jarak jauh. Tugas-tugas ini mengajarkan saya untuk menjaga pencatatan tetap akurat, mengikuti prosedur dengan tepat, dan memperlakukan uptime dengan serius untuk layanan 24/7.",
    "Taught lab sessions": "Mengajar sesi praktikum kepada mahasiswa S1 pada delapan mata kuliah: Pattern Software Design, Object-Oriented Programming, Data Mining, Computer Vision, Algorithm and Programming, Code Reengineering, Scientific Computing, Basic Programming, dan Speech Recognition. Saya juga menyusun soal ujian praktikum, menilai pekerjaan mahasiswa, dan mengawasi ujian. Menjelaskan konsep teknis kepada mahasiswa dengan berbagai tingkat pemahaman telah melatih kemampuan komunikasi saya, sedangkan menilai dan menyusun soal ujian mengajarkan saya ketelitian dan keadilan. Saya dua kali meraih penghargaan Best Part-Time Assistant.",
    "Active in a Buddhist": "Aktif di organisasi mahasiswa Buddhis dengan peran berbeda di berbagai acara. Saya menjadi PIC Green Hope 1, kunjungan menanam pohon ke panti jompo. Saya juga mengelola perekrutan volunteer dan menjadi operator Asadha Puja, membantu menulis dan memerankan drama panggung serta menyiapkan perlengkapan DV Teach, dan menjadi volunteer di Malam Keakraban dan Kathina Puja. Acara-acara ini mengajarkan saya berkoordinasi dengan tim, memenuhi deadline, dan turun tangan kapan pun bantuan dibutuhkan.",
    "Held progressively": "Memegang peran yang semakin besar di organisasi bela diri mahasiswa. Saya memulai di divisi internal dengan mengelola catatan kehadiran, lalu menjadi Sekretaris untuk dua acara besar (Pengabdian Kepada Masyarakat 2025 dan Latihan Dasar Kepemimpinan Aktivis 2026), menyusun proposal dan laporan akhir, serta membawakan materi “Administrasi &amp; Operasi” sebagai pembicara. Sebagai Koordinator Divisi Publikasi dan Eksternal, saya memimpin tim yang membuat konten media sosial dan video serta mengelola hubungan Media Partner dengan organisasi lain. Saya juga menjadi PIC Latihan Dasar Kepemimpinan Calon Pengurus 2026, memimpin tim untuk menyiapkan aktivis baru menjadi pengurus, dan menjadi pembicara tentang “Branding.”",
    "Took a flat and messy": "Mengubah dataset ritel online yang datar dan berantakan menjadi database MySQL yang ternormalisasi. Kami membersihkan data dengan Python, merancang skema 6 tabel dalam 3NF, dan memuatnya secara bertahap (batch). Kemudian kami menulis query transaksional, laporan analitik, trigger, dan stored procedure untuk mengotomatiskan pembaruan inventaris dan pencarian faktur pelanggan.",
    "A web-based recruitment": "Platform rekrutmen berbasis web yang menyembunyikan atribut sensitif kandidat (foto, jenis kelamin, kontak pribadi) pada tahap penyaringan awal, sehingga perekrut menilai pelamar berdasarkan keterampilan dan pengalaman terlebih dahulu. Pencari kerja dapat mencari dan memfilter lowongan, mengelola profil dan CV, serta melamar pekerjaan. Perusahaan mendapatkan dashboard rekrutmen untuk mengelola lowongan dan mencari pelamar. Proyek ini dibangun dengan Scrum dan bertujuan mengurangi bias gender dalam perekrutan, terutama bagi perempuan muda dan lulusan baru.",
    "An end-to-end ETL": "Pipeline ETL end-to-end yang mengambil data real estate California mentah, membersihkan dan mentransformasikannya, memuatnya ke data warehouse star-schema, dan me-refresh secara otomatis setiap hari. Data akhir menjadi sumber dashboard Power BI yang menampilkan jumlah properti, harga rata-rata, dan harga per kaki persegi di berbagai county dan tipe rumah.",
    "An interactive Tableau": "Dasbor Tableau interaktif yang menganalisis 100.000 data karyawan di 9 departemen selama periode 10 tahun (2015-2025). Proyek ini bertujuan menjawab satu pertanyaan: di mana attrition terkonsentrasi, dan apakah lembur benar-benar menjadi pendorongnya? Dashboard melacak jumlah karyawan bulanan dibandingkan pengunduran diri, serta merinci attrition berdasarkan departemen, jabatan, dan tingkat pendidikan, dengan filter departemen dan peran.",
    "An analytics project": "Proyek analitik pada dataset SDM multinasional hipotetis berisi 2 juta data karyawan dengan 12 atribut. Kami membersihkan dan mengeksplorasi data, lalu melatih model klasifikasi untuk memprediksi status karyawan (Aktif, Mengundurkan Diri, Diberhentikan, Pensiun). Tujuannya adalah menguji apakah gaji mendorong attrition dan melihat apa yang sebenarnya dapat diprediksi SDM dari data ini."
  };

  const CAPTIONS = {
    "PT. Vision Cemerlang Office": "Kantor PT. Vision Cemerlang",
    "Weekly Checks of the Channel's RF Frequency (db)": "Pemeriksaan Mingguan Frekuensi RF (dB)",

    "Class of Computer Vision Lab": "Kelas Lab Computer Vision",
    "Best Performing Part-Time Assistant Even Semester 2025/2026 Certificate": "Sertifikat Best Performing Part-Time Assistant Even Semester 2025/2026",

    "Event & Equipment Staff DV Teach 2025": "Staf Acara & Perlengkapan DV Teach 2025",
    "PIC of Green Hope 1 2025": "PIC di Acara Green Hope 1 2025",
    "Volunteer Malam Keakraban 2025": "Volunteer Acara Malam Keakraban 2025",
    "Event Staff Asadha Puja 2025": "Panitia Acara Asadha Puja 2025",
    "Volunteer Kathina Puja 2025": "Volunteer Acara Kathina Puja 2025",

    "PIC of Latihan Dasar Kepemimpinan Calon Pengurus 2026": "PIC Latihan Dasar Kepemimpinan Calon Pengurus 2026",
    "Internal Activist": "Aktivis Internal",
    "Secretary for Pengabdian Kepada Masyarakat 2025": "Sekretaris Acara Pengabdian Kepada Masyarakat 2025",
    "Secretary for Latihan Dasar Kepemimpinan Aktivis 2026": "Sekretaris Acara Latihan Dasar Kepemimpinan Aktivis 2026",
    "Coordinator of Publication and External Division": "Koordinator Divisi Hubungan Masyarakat",

    "6-Table Schema": "Skema 6 Tabel",
    "EquiHire Home Page for Job Seekers": "Halaman Beranda EquiHire untuk Pencari Kerja",
    "Steps for Transforming Data": "Langkah Transformasi Data",
    "Employee Attrition Dashboard": "Dasbor Attrition Karyawan",
    "Evaluation of the Classification Model": "Evaluasi Model Klasifikasi"
  };

  const BANDS = { "ABOUT ME": "TENTANG SAYA", "EXPERIENCE": "PENGALAMAN", "PROJECTS": "PROYEK" };
  const NEXT = { en: "Next Image ", id: "Gambar Berikutnya " };

  const SELECTOR = "nav a, .hero h1, .hero p, .btn, .about p, h2, h3, .date, .desc";
  const norm = s => s.replace(/\s+/g, " ").trim();
  const keys = Object.keys(PAGE).sort((a, b) => b.length - a.length); // longest match wins
  let lang = "en";

  function translatePage() {
    document.querySelectorAll(SELECTOR).forEach(el => {
      if (!el.dataset.en) {
        const k = keys.find(k => norm(el.textContent).startsWith(k));
        if (!k) return;
        el.dataset.en = el.innerHTML; el.dataset.key = k;
      }
      el.innerHTML = lang === "id" ? PAGE[el.dataset.key] : el.dataset.en;
    });
  }

  function translateCaption(p) {
    if (lang === "id") {
      const t = CAPTIONS[p.textContent];
      if (t && t !== p.textContent) { p.dataset.en = p.textContent; p.textContent = t; }
    } else if (p.dataset.en && !(p.textContent in CAPTIONS)) {
      p.textContent = p.dataset.en;
    }
  }

  function translateButtons() {
    document.querySelectorAll(".next").forEach(b => {
      const node = [...b.childNodes].find(n => n.nodeType === 3);
      if (node) node.nodeValue = NEXT[lang];
    });
  }

  function rebuildBands() {
    document.querySelectorAll(".band").forEach(b => {
      b.dataset.en = b.dataset.en || b.dataset.text;
      const text = lang === "id" ? (BANDS[b.dataset.en] || b.dataset.en) : b.dataset.en;
      const half = `${text} \u2022 `.repeat(Math.ceil(Math.max(screen.width, innerWidth) / 70) + 4);
      b.innerHTML = `<div class="track" aria-hidden="true"><span>${half}</span><span>${half}</span></div>`;
    });
  }

  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = lang === "id" ? "Rio Dwi Chandra | Portofolio" : "Rio Dwi Chandra | Portfolio";
    document.querySelectorAll(".lang button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    translatePage();
    document.querySelectorAll(".cap p").forEach(translateCaption);
    translateButtons();
    rebuildBands();
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  // keep captions translated when the carousel moves to the next image
  const watcher = new MutationObserver(muts => muts.forEach(m => translateCaption(m.target)));
  document.querySelectorAll(".cap p").forEach(p => watcher.observe(p, { childList: true }));

  document.querySelectorAll(".lang button").forEach(b =>
    b.addEventListener("click", () => setLang(b.dataset.lang)));

  let saved = "en";
  try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (saved === "id") setLang("id");
})();
