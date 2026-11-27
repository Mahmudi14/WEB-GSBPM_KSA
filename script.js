/* ========================================
   GSBPM KSA — WEBSITE VERSION 1.0
======================================== */

/* ========================================
   DATA 8 FASE DAN 44 SUBPROSES

   Format setiap subproses:
   1. Nama Inggris
   2. Nama Indonesia
   3. Implementasi KSA
   4. Output
   5. Bukti dukung potensial

   Seluruh implementasi merupakan draf
   pemetaan yang perlu divalidasi.
======================================== */

const phases = [
  /* PHASE 01 — SPECIFY NEEDS */

  {
    title: "Specify Needs",
    subtitle: "Identifikasi Kebutuhan",
    icon: "target",

    description:
      "Mengidentifikasi kebutuhan statistik yang mendasari penyelenggaraan Survei KSA, termasuk kebutuhan pengguna, tujuan statistik, konsep, dan ketersediaan sumber data.",

    input: "Kebutuhan statistik pertanian",

    process: "Identifikasi dan perumusan kebutuhan",

    output: "Rumusan kebutuhan statistik KSA",

    role: "BPS dan pemangku kepentingan terkait, sesuai kewenangan.",

    subs: [
      [
        "Identify needs",
        "Identifikasi Kebutuhan",
        "Mengidentifikasi kebutuhan data luas panen padi yang objektif, akurat, dan tepat waktu untuk mendukung kebijakan pangan dan pertanian.",
        "Rumusan kebutuhan statistik luas panen.",
        "Kajian kebutuhan data dan metadata kegiatan.",
      ],

      [
        "Consult and confirm needs",
        "Konsultasi dan Konfirmasi Kebutuhan",
        "Mengonsultasikan kebutuhan statistik pertanian dengan pengguna data dan instansi terkait, termasuk kebutuhan cakupan wilayah dan periode penyajian.",
        "Kebutuhan pengguna yang terkonfirmasi.",
        "Notulen koordinasi dan dokumentasi konsultasi.",
      ],

      [
        "Establish output objectives",
        "Penetapan Tujuan Output",
        "Menetapkan keluaran statistik KSA berupa estimasi luas fase tanaman padi, termasuk luas panen dan informasi potensi panen.",
        "Tujuan dan spesifikasi umum keluaran statistik.",
        "Kerangka acuan kerja dan metadata.",
      ],

      [
        "Identify concepts",
        "Identifikasi Konsep",
        "Mengidentifikasi konsep statistik yang dibutuhkan, seperti luas panen, fase pertumbuhan padi, dan kondisi lahan pertanian.",
        "Daftar konsep statistik.",
        "Dokumen konsep dan definisi.",
      ],

      [
        "Check data availability and suitability",
        "Pemeriksaan Ketersediaan dan Kesesuaian Data",
        "Meninjau ketersediaan sumber data pertanian, peta lahan, citra geospasial, serta kesesuaiannya dengan kebutuhan estimasi.",
        "Inventarisasi sumber data dan kesenjangan informasi.",
        "Peta lahan, metadata, dan kajian sumber data.",
      ],

      [
        "Prepare and submit business case",
        "Penyusunan dan Pengajuan Justifikasi Kegiatan",
        "Merumuskan dasar penyelenggaraan atau pengembangan KSA dengan mempertimbangkan kebutuhan statistik, metodologi, sumber daya, biaya, dan manfaat kegiatan.",
        "Usulan penyelenggaraan atau pengembangan kegiatan.",
        "KAK, dokumen perencanaan, dan dokumen persetujuan.",
      ],
    ],
  },

  /* PHASE 02 — DESIGN */

  {
    title: "Design",
    subtitle: "Perancangan",
    icon: "drafting-compass",

    description:
      "Merancang metodologi, instrumen, kerangka sampel, variabel, serta mekanisme pengumpulan, pengolahan, analisis, dan penyajian statistik KSA.",

    input: "Rumusan kebutuhan statistik",

    process: "Perancangan metodologi dan sistem",

    output: "Rancangan penyelenggaraan KSA",

    role: "Tim metodologi dan tim statistik tanaman pangan, dengan masukan satuan kerja terkait.",

    subs: [
      [
        "Design outputs and dissemination",
        "Perancangan Output dan Diseminasi",
        "Merancang bentuk tabel, indikator, tingkat penyajian wilayah, periodisasi, dan produk publikasi hasil KSA.",
        "Rancangan keluaran dan produk diseminasi.",
        "Dummy tabel dan rancangan publikasi.",
      ],

      [
        "Design variables",
        "Perancangan Variabel",
        "Menentukan definisi operasional variabel KSA, termasuk kode fase tanaman, identitas segmen, subsegmen, dan informasi pengamatan.",
        "Spesifikasi variabel dan klasifikasi.",
        "Metadata variabel dan pedoman konsep definisi.",
      ],

      [
        "Design collection",
        "Perancangan Pengumpulan Data",
        "Merancang mekanisme pengamatan langsung, penggunaan aplikasi, dokumentasi foto, jadwal pendataan, dan pengawasan.",
        "Rancangan prosedur pengumpulan data.",
        "Pedoman dan spesifikasi instrumen pendataan.",
      ],

      [
        "Design frame and sample",
        "Perancangan Kerangka dan Sampel",
        "Merancang kerangka sampel berbasis area serta metode pemilihan segmen dan subsegmen dengan memanfaatkan informasi geospasial.",
        "Desain kerangka sampel dan metode sampling.",
        "Dokumen metodologi sampling dan peta kerangka.",
      ],

      [
        "Design processing and analysis",
        "Perancangan Pengolahan dan Analisis",
        "Merancang prosedur validasi, estimasi luas fase tanaman, perlakuan data bermasalah, dan metode analisis hasil KSA.",
        "Rancangan metode pengolahan dan analisis.",
        "Dokumen metodologi estimasi dan aturan validasi.",
      ],

      [
        "Design production systems and workflows",
        "Perancangan Sistem Produksi dan Alur Kerja",
        "Merancang hubungan sistem pendataan, pengawasan, pengolahan, analisis, serta pembagian peran pelaksana kegiatan.",
        "Rancangan sistem dan alur kerja KSA.",
        "Diagram proses bisnis dan spesifikasi sistem.",
      ],
    ],
  },

  /* PHASE 03 — BUILD */

  {
    title: "Build",
    subtitle: "Implementasi Rancangan",
    icon: "settings",

    description:
      "Menyiapkan, mengembangkan atau menggunakan kembali, mengintegrasikan, dan menguji instrumen serta sistem produksi statistik sebelum digunakan dalam kegiatan KSA.",

    input: "Rancangan metodologi dan sistem",

    process: "Pembangunan dan pengujian sistem",

    output: "Sistem siap dioperasikan",

    role: "Tim pengembang sistem dan tim teknis KSA sesuai kewenangan.",

    subs: [
      [
        "Reuse or build collection instruments",
        "Penggunaan Kembali atau Pembangunan Instrumen",
        "Menyiapkan atau mengembangkan aplikasi pendataan untuk merekam identitas sampel, fase tanaman, lokasi, dan dokumentasi hasil pengamatan.",
        "Instrumen pengumpulan data yang siap diuji.",
        "Dokumentasi aplikasi dan hasil pengujian instrumen.",
      ],

      [
        "Reuse or build processing and analysis components",
        "Pembangunan Komponen Pengolahan dan Analisis",
        "Menyiapkan komponen sistem untuk pemeriksaan data, validasi, penghitungan estimasi, dan analisis hasil KSA.",
        "Komponen pengolahan dan analisis.",
        "Dokumentasi sistem dan program pengolahan.",
      ],

      [
        "Reuse or build dissemination components",
        "Pembangunan Komponen Diseminasi",
        "Menyiapkan komponen penyajian hasil statistik, seperti format tabel, sistem publikasi, dan visualisasi data.",
        "Komponen diseminasi statistik.",
        "Template publikasi dan dokumentasi sistem.",
      ],

      [
        "Configure workflows",
        "Konfigurasi Alur Kerja",
        "Mengatur aliran data dari petugas lapangan menuju sistem pengawasan, pengolahan, analisis, dan diseminasi.",
        "Alur kerja operasional yang terkonfigurasi.",
        "Dokumentasi konfigurasi dan diagram sistem.",
      ],

      [
        "Test production systems",
        "Pengujian Sistem Produksi",
        "Menguji fungsi aplikasi, pengiriman data, integrasi sistem, serta komponen pengolahan untuk memastikan sistem berjalan sesuai rancangan.",
        "Hasil pengujian teknis sistem.",
        "Dokumen pengujian dan daftar perbaikan.",
      ],

      [
        "Test statistical business process",
        "Pengujian Proses Bisnis Statistik",
        "Melakukan uji coba proses bisnis ketika diperlukan, mencakup pengamatan lapangan hingga pengolahan dan analisis hasil.",
        "Hasil uji coba proses bisnis.",
        "Laporan pilot atau uji coba kegiatan.",
      ],

      [
        "Finalise production systems",
        "Finalisasi Sistem Produksi",
        "Menyelesaikan penyempurnaan sistem, dokumentasi teknis, dan kesiapan penggunaan sistem untuk pelaksanaan kegiatan.",
        "Sistem produksi siap digunakan.",
        "Manual aplikasi dan dokumentasi finalisasi.",
      ],
    ],
  },

  /* PHASE 04 — COLLECT */

  {
    title: "Collect",
    subtitle: "Pengumpulan Data",
    icon: "map-pinned",

    description:
      "Melaksanakan pengumpulan data melalui pengamatan langsung terhadap kondisi dan fase pertumbuhan tanaman padi pada titik sampel yang telah ditetapkan.",

    input: "Sampel, petugas, dan aplikasi",

    process: "Pengamatan dan pengumpulan data",

    output: "Data hasil pengamatan KSA",

    role: "BPS Pusat, BPS Provinsi, BPS Kabupaten/Kota, petugas dan pengawas KSA sesuai pembagian tugas.",

    subs: [
      [
        "Create frame and select sample",
        "Penyiapan Kerangka dan Pemilihan Sampel",
        "Menyiapkan kerangka sampel area dan menetapkan sampel segmen serta titik pengamatan sesuai metodologi. Untuk pengamatan rutin, sampel yang telah ditetapkan dapat digunakan kembali sesuai ketentuan.",
        "Daftar dan peta sampel KSA.",
        "Daftar sampel dan peta segmen.",
      ],

      [
        "Set up collection",
        "Persiapan Pengumpulan Data",
        "Menyiapkan petugas, pembagian beban kerja, pelatihan atau penyegaran, perangkat pendataan, aplikasi, dan daftar lokasi pengamatan.",
        "Petugas dan instrumen siap digunakan.",
        "SK petugas, surat tugas, dan dokumentasi pelatihan.",
      ],

      [
        "Run collection",
        "Pelaksanaan Pengumpulan Data",
        "Petugas mengunjungi titik sampel, mengidentifikasi fase pertumbuhan tanaman, mengambil foto amatan, mencatat hasil pengamatan, dan mengirimkan data melalui aplikasi. Pengawas melakukan monitoring pelaksanaan pendataan.",
        "Data dan dokumentasi hasil pengamatan bulanan.",
        "Foto amatan, catatan monitoring, dan dokumentasi pengawasan yang diizinkan.",
      ],

      [
        "Finalise collection",
        "Finalisasi Pengumpulan Data",
        "Memastikan kelengkapan pengumpulan data, menyelesaikan kendala pendataan, serta menyiapkan data dan metadata untuk memasuki tahap pengolahan.",
        "Dataset hasil pengumpulan data.",
        "Rekap penyelesaian pendataan dan catatan pemeriksaan.",
      ],
    ],
  },

  /* PHASE 05 — PROCESS */

  {
    title: "Process",
    subtitle: "Pengolahan Data",
    icon: "database",

    description:
      "Mengintegrasikan, memeriksa, membersihkan, dan mentransformasikan hasil pengamatan KSA menjadi data statistik yang siap dianalisis.",

    input: "Data hasil pengamatan",

    process: "Validasi dan pengolahan estimasi",

    output: "Data statistik siap dianalisis",

    role: "Tim pengolahan dan tim teknis statistik tanaman pangan sesuai kewenangan.",

    subs: [
      [
        "Integrate data",
        "Integrasi Data",
        "Menggabungkan data hasil pengamatan dengan identitas sampel, informasi wilayah, dan sumber pendukung yang diperlukan dalam pengolahan.",
        "Dataset terintegrasi.",
        "Dataset konsolidasi dan dokumentasi integrasi.",
      ],

      [
        "Classify and code",
        "Klasifikasi dan Pengkodean",
        "Memastikan klasifikasi dan kode fase pengamatan, identitas wilayah, serta kategori data sesuai dengan standar yang telah ditetapkan.",
        "Data dengan klasifikasi dan kode yang konsisten.",
        "Daftar kode dan pedoman klasifikasi.",
      ],

      [
        "Review and validate",
        "Pemeriksaan dan Validasi",
        "Memeriksa kelengkapan, konsistensi fase tanaman, kemungkinan duplikasi, perubahan yang tidak wajar, dan kesesuaian hasil pengamatan.",
        "Daftar data valid dan data yang perlu ditindaklanjuti.",
        "Rekap validasi dan daftar anomali.",
      ],

      [
        "Edit and impute",
        "Penyuntingan dan Imputasi",
        "Menindaklanjuti data yang bermasalah melalui koreksi atau metode penanganan data hilang sesuai pedoman. Penerapan imputasi dalam KSA perlu dikonfirmasi.",
        "Dataset yang telah ditindaklanjuti.",
        "Catatan koreksi dan dokumentasi imputasi jika diterapkan.",
      ],

      [
        "Derive new variables and units",
        "Pembentukan Variabel dan Unit Turunan",
        "Membentuk variabel atau indikator turunan yang diperlukan untuk estimasi dan analisis berdasarkan data pengamatan serta metodologi KSA.",
        "Variabel turunan siap digunakan.",
        "Dokumentasi rumus dan spesifikasi variabel.",
      ],

      [
        "Calculate weights",
        "Penghitungan Pembobot",
        "Menerapkan atau menghitung pembobot dan faktor estimasi sesuai desain sampel. Mekanisme teknis pembobotan perlu dikonfirmasi berdasarkan metodologi yang berlaku.",
        "Pembobot atau faktor estimasi.",
        "Dokumen metodologi dan formula estimasi.",
      ],

      [
        "Calculate aggregates",
        "Penghitungan Agregat",
        "Menghitung estimasi luas fase tanaman dan luas panen berdasarkan data pengamatan, cakupan area, dan metode estimasi yang ditetapkan.",
        "Agregat estimasi statistik KSA.",
        "Tabel estimasi dan dokumentasi penghitungan.",
      ],

      [
        "Finalise data files",
        "Finalisasi File Data",
        "Menyelesaikan pengolahan dan menyiapkan dataset serta tabel hasil estimasi sebagai masukan pada fase analisis.",
        "Dataset dan tabel hasil pengolahan.",
        "File hasil pengolahan dan rekap finalisasi.",
      ],
    ],
  },

  /* PHASE 06 — ANALYSE */

  {
    title: "Analyse",
    subtitle: "Analisis Data",
    icon: "chart-no-axes-combined",

    description:
      "Menganalisis, menginterpretasikan, dan memeriksa kewajaran hasil estimasi KSA sebelum disajikan kepada pengguna data.",

    input: "Hasil pengolahan dan estimasi",

    process: "Analisis dan validasi hasil",

    output: "Hasil statistik siap dirilis",

    role: "Tim statistik tanaman pangan dan penanggung jawab analisis sesuai kewenangan.",

    subs: [
      [
        "Prepare draft outputs",
        "Penyusunan Output Awal",
        "Menyusun tabel, grafik, dan rancangan narasi hasil estimasi luas panen serta fase tanaman padi.",
        "Draf keluaran statistik.",
        "Draf tabel, grafik, dan bahan analisis.",
      ],

      [
        "Validate outputs",
        "Validasi Output",
        "Memeriksa kewajaran estimasi melalui perbandingan antarperiode, antarwilayah, pola musim tanam, dan informasi pendukung yang relevan.",
        "Hasil statistik yang telah diperiksa.",
        "Tabel pembanding dan catatan validasi.",
      ],

      [
        "Interpret and explain outputs",
        "Interpretasi dan Penjelasan Output",
        "Menginterpretasikan perubahan luas panen, potensi panen, pola musiman, serta faktor pendukung yang dapat menjelaskan perkembangan statistik.",
        "Narasi analisis dan interpretasi.",
        "Bahan pembahasan dan catatan analisis.",
      ],

      [
        "Apply disclosure control",
        "Pengendalian Pengungkapan Data",
        "Memeriksa keluaran statistik agar penyajian data agregat dan informasi geospasial tidak melanggar ketentuan kerahasiaan atau pembatasan akses data.",
        "Keluaran yang memenuhi ketentuan akses.",
        "Catatan pemeriksaan kerahasiaan jika diperlukan.",
      ],

      [
        "Finalise outputs",
        "Finalisasi Output",
        "Menyelesaikan pemeriksaan konsistensi, narasi, tabel, metadata, dan persetujuan hasil statistik sebelum diseminasi.",
        "Keluaran statistik siap didiseminasikan.",
        "Tabel final dan bahan persetujuan rilis.",
      ],
    ],
  },

  /* PHASE 07 — DISSEMINATE */

  {
    title: "Disseminate",
    subtitle: "Diseminasi",
    icon: "megaphone",

    description:
      "Menyajikan dan menyebarluaskan hasil statistik KSA melalui produk statistik dan kanal informasi yang dapat diakses oleh pengguna.",

    input: "Hasil statistik tervalidasi",

    process: "Penyajian dan publikasi",

    output: "Produk statistik untuk pengguna",

    role: "Tim statistik tanaman pangan dan tim diseminasi BPS sesuai kewenangan.",

    subs: [
      [
        "Update output systems",
        "Pemutakhiran Sistem Output",
        "Menyiapkan dan memperbarui data serta metadata hasil KSA pada sistem penyajian statistik.",
        "Sistem penyajian yang telah diperbarui.",
        "Tabel statistik dan dokumentasi pemutakhiran.",
      ],

      [
        "Produce dissemination products",
        "Penyusunan Produk Diseminasi",
        "Menyusun produk statistik seperti Berita Resmi Statistik, publikasi luas panen dan produksi padi, tabel, dan infografis.",
        "Produk diseminasi statistik.",
        "Naskah publikasi, BRS, dan infografis.",
      ],

      [
        "Release dissemination products",
        "Perilisan Produk Diseminasi",
        "Merilis hasil statistik melalui kanal resmi BPS sesuai jadwal dan ketentuan publikasi.",
        "Produk statistik yang telah dipublikasikan.",
        "Tautan publikasi dan dokumentasi rilis.",
      ],

      [
        "Promote dissemination products",
        "Promosi Produk Diseminasi",
        "Menyampaikan informasi ketersediaan hasil statistik kepada masyarakat melalui website, media sosial, dan kegiatan komunikasi statistik.",
        "Informasi statistik yang lebih mudah ditemukan.",
        "Konten media sosial dan dokumentasi diseminasi.",
      ],

      [
        "Provide user support",
        "Pelayanan Pengguna Data",
        "Memberikan penjelasan mengenai konsep, metodologi, hasil statistik, serta layanan permintaan data sesuai ketentuan.",
        "Informasi dan layanan bagi pengguna data.",
        "Dokumentasi pelayanan dan masukan pengguna.",
      ],
    ],
  },

  /* PHASE 08 — EVALUATE */

  {
    title: "Evaluate",
    subtitle: "Evaluasi",
    icon: "clipboard-check",

    description:
      "Mengevaluasi kualitas, efektivitas, kendala, dan pelaksanaan Survei KSA sebagai dasar penyempurnaan kegiatan pada periode berikutnya.",

    input: "Dokumentasi dan hasil kegiatan",

    process: "Evaluasi dan perumusan perbaikan",

    output: "Rencana tindak lanjut",

    role: "Tim pengelola KSA pada tingkat pusat, provinsi, dan kabupaten/kota sesuai kewenangan.",

    subs: [
      [
        "Gather evaluation inputs",
        "Pengumpulan Bahan Evaluasi",
        "Mengumpulkan informasi mengenai capaian pendataan, kendala lapangan, kualitas data, performa sistem, dan masukan petugas serta pengguna.",
        "Bahan dan indikator evaluasi.",
        "Rekap monitoring dan dokumentasi kendala.",
      ],

      [
        "Conduct evaluation",
        "Pelaksanaan Evaluasi",
        "Mengevaluasi pelaksanaan kegiatan, mengidentifikasi permasalahan, menilai capaian, dan merumuskan peluang peningkatan kualitas.",
        "Hasil evaluasi dan rekomendasi.",
        "Laporan evaluasi dan notulen pembahasan.",
      ],

      [
        "Agree an action plan",
        "Penyepakatan Rencana Tindak Lanjut",
        "Menentukan langkah perbaikan, penanggung jawab, dan tindak lanjut untuk meningkatkan penyelenggaraan Survei KSA pada periode berikutnya.",
        "Rencana tindak lanjut perbaikan.",
        "Dokumen rencana aksi dan monitoring tindak lanjut.",
      ],
    ],
  },
];

/* ========================================
   DATA ANGGOTA TIM

   Tambah atau kurangi anggota sesuai
   kebutuhan. Ganti nama, jabatan, foto.
======================================== */

/* ========================================
   DATA ANGGOTA TIM — 11 MEMBERS
======================================== */

const teamMembers = [
  {
    name: "Nama Anggota 1",
    role: "Anggota Tim",
    photo: "assets/team-1.jpg",
  },

  {
    name: "Nama Anggota 2",
    role: "Anggota Tim",
    photo: "assets/team-2.jpg",
  },

  {
    name: "Nama Anggota 3",
    role: "Anggota Tim",
    photo: "assets/team-3.jpg",
  },

  {
    name: "Nama Anggota 4",
    role: "Anggota Tim",
    photo: "assets/team-4.jpg",
  },

  {
    name: "Nama Anggota 5",
    role: "Anggota Tim",
    photo: "assets/team-5.jpg",
  },

  {
    name: "Nama Anggota 6",
    role: "Anggota Tim",
    photo: "assets/team-6.jpg",
  },

  {
    name: "Nama Anggota 7",
    role: "Anggota Tim",
    photo: "assets/team-7.jpg",
  },

  {
    name: "Nama Anggota 8",
    role: "Anggota Tim",
    photo: "assets/team-8.jpg",
  },

  {
    name: "Nama Anggota 9",
    role: "Anggota Tim",
    photo: "assets/team-9.jpg",
  },

  {
    name: "Nama Anggota 10",
    role: "Anggota Tim",
    photo: "assets/team-10.jpg",
  },

  {
    name: "Nama Anggota 11",
    role: "Anggota Tim",
    photo: "assets/team-11.jpg",
  },
];

/* ========================================
   GLOBAL STATE & HELPERS
======================================== */

let activePhase = 0;
let orbitPaused = false;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function icon(name) {
  return `<i data-lucide="${name}"></i>`;
}

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function scrollToElement(element) {
  element?.scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth",
    block: "start",
  });
}

/* ========================================
   GENERATE HERO ORBIT
======================================== */

function renderOrbit() {
  const orbitRotor = document.getElementById("orbitRotor");

  orbitRotor.innerHTML = phases
    .map(
      (phase, index) => `

        <div class="orbit-slot"
             style="--angle:${index * 45}deg">

            <div class="orbit-counter">

                <button
                    class="orbit-node"
                    data-orbit-phase="${index}"
                    aria-label="Jelajahi fase ${index + 1}: ${phase.title}">

                    ${icon(phase.icon)}

                    <strong>
                        ${formatNumber(index + 1)}
                    </strong>

                    <span>${phase.title}</span>

                </button>

            </div>

        </div>

    `,
    )
    .join("");

  orbitRotor.querySelectorAll("[data-orbit-phase]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.orbitPhase);

      selectPhase(index, true);
    });
  });
}

/* ========================================
   ORBIT PAUSE / PLAY
======================================== */

function initOrbitControl() {
  const stage = document.getElementById("orbitStage");

  const control = document.getElementById("orbitControl");

  if (reducedMotion.matches) {
    stage.classList.add("paused");
    control.hidden = true;
    return;
  }

  control.addEventListener("click", () => {
    orbitPaused = !orbitPaused;

    stage.classList.toggle("paused", orbitPaused);

    control.setAttribute("aria-pressed", String(orbitPaused));

    control.innerHTML = orbitPaused
      ? `${icon("play")}
               <span>Putar animasi</span>`
      : `${icon("pause")}
               <span>Jeda animasi</span>`;

    refreshIcons();
  });
}

/* ========================================
   GENERATE SIDEBAR PHASE NAVIGATION
======================================== */

/* ========================================
   RESPONSIVE PHASE NAVIGATION
======================================== */

function renderPhaseCards() {
  const phaseGrid = document.getElementById("phaseGrid");

  phaseGrid.innerHTML = phases
    .map(
      (phase, index) => `

        <button

            type="button"

            class="phase-card
            ${activePhase === index ? "active" : ""}"

            data-phase="${index}"

            aria-label="Fase ${index + 1}: ${phase.title}"

            aria-pressed="${activePhase === index}"

            aria-controls="phaseDetail"

            title="${phase.title}">

            <!-- Phase Icon -->

            <div class="phase-icon">

                ${icon(phase.icon)}

            </div>

            <!-- Desktop Label -->

            <div class="phase-card-info">

                <strong>

                    ${formatNumber(index + 1)}.
                    ${phase.title}

                </strong>

                <small>

                    ${phase.subs.length}
                    Subproses

                </small>

            </div>

            <!-- Mobile Label -->

            <span class="mobile-phase-label">

                Fase ${index + 1}

            </span>

            <!-- Desktop Indicator -->

            <div class="phase-indicator">

                ${icon("chevron-right")}

            </div>

        </button>

    `,
    )
    .join("");

  /* Phase Selection */

  phaseGrid.querySelectorAll("[data-phase]").forEach((button) => {
    button.addEventListener("click", () => {
      selectPhase(
        Number(button.dataset.phase),

        true,
      );
    });
  });

  refreshIcons();
}

/* ========================================
   CHANGE ACTIVE PHASE
======================================== */

function selectPhase(index, shouldScroll = false) {
  /* Validate Phase */

  if (!Number.isInteger(index) || index < 0 || index >= phases.length) {
    return;
  }

  /* Update Active Phase */

  activePhase = index;

  /* Update Phase Navigation */

  document.querySelectorAll(".phase-card[data-phase]").forEach((card) => {
    const isActive = Number(card.dataset.phase) === index;

    card.classList.toggle("active", isActive);

    card.setAttribute("aria-pressed", String(isActive));
  });

  /* Update Mobile Counter */

  const mobileCounter = document.getElementById("mobilePhaseCounter");

  if (mobileCounter) {
    mobileCounter.textContent = `${index + 1} / ${phases.length}`;
  }

  /* Render Selected Phase */

  renderPhaseDetail();

  /* Automatically Return to
       Beginning of Selected Phase */

  if (shouldScroll) {
    const explorerLayout = document.getElementById("explorerLayout");

    if (explorerLayout) {
      scrollToElement(explorerLayout);
    }
  }
}

/* ========================================
   GENERATE PHASE DETAIL
======================================== */

function renderPhaseDetail() {
  const phase = phases[activePhase];

  const detail = document.getElementById("phaseDetail");

  const subprocesses = phase.subs
    .map(
      (sub, index) => `

        <details class="accordion-item"
                 ${index === 0 ? "open" : ""}>

            <summary>

                <div class="sub-number">
                    ${activePhase + 1}.${index + 1}
                </div>

                <div class="sub-title">

                    <strong>${sub[0]}</strong>

                    <small>${sub[1]}</small>

                </div>

                <i data-lucide="chevron-down"
                   class="accordion-chevron"></i>

            </summary>

            <div class="accordion-content">

                <h4>Implementasi dalam Survei KSA</h4>

                <p>${sub[2]}</p>

                <div class="sub-info-grid">

                    <div class="sub-info">

                        ${icon("package-check")}

                        <strong>Output</strong>

                        <p>${sub[3]}</p>

                    </div>

                    <div class="sub-info">

                        ${icon("folder-open")}

                        <strong>Bukti Dukung Potensial</strong>

                        <p>${sub[4]}</p>

                    </div>

                </div>

            </div>

        </details>

    `,
    )
    .join("");

  detail.innerHTML = `

        <div class="phase-enter">

            <div class="phase-banner">

                <div class="phase-banner-icon">

                    ${icon(phase.icon)}

                </div>

                <div class="phase-banner-text">

                    <small>
                        PHASE ${formatNumber(activePhase + 1)}
                    </small>

                    <h3>${phase.title}</h3>

                    <p>${phase.subtitle}</p>

                </div>

                <span class="phase-watermark">

                    ${formatNumber(activePhase + 1)}

                </span>

            </div>

            <div class="phase-body">

                <p class="phase-description">

                    ${phase.description}

                </p>

                <!-- Input - Process - Output -->

                <div class="ipo-grid">

                    <div class="ipo-box">

                        ${icon("folder-input")}

                        <small>INPUT</small>

                        <p>${phase.input}</p>

                    </div>

                    <i data-lucide="arrow-right"
                       class="ipo-arrow"></i>

                    <div class="ipo-box process">

                        ${icon("workflow")}

                        <small>PROCESS</small>

                        <p>${phase.process}</p>

                    </div>

                    <i data-lucide="arrow-right"
                       class="ipo-arrow"></i>

                    <div class="ipo-box">

                        ${icon("file-check-2")}

                        <small>OUTPUT</small>

                        <p>${phase.output}</p>

                    </div>

                </div>

                <!-- Subproses -->

                <div class="subprocess-heading">

                    <h3>Eksplorasi Subproses</h3>

                    <span>
                        ${phase.subs.length} Subproses
                    </span>

                </div>

                <div class="accordion-list">

                    ${subprocesses}

                </div>

                <!-- Pelaksana -->

                <div class="sub-info"
                     style="margin-top:20px">

                    ${icon("users")}

                    <strong>Pelaksana / Pihak Terkait</strong>

                    <p>${phase.role}</p>

                </div>

                <div class="draft-note">

                    ${icon("info")}

                    <span>
                        Pemetaan awal berdasarkan GSBPM 5.2
                        dan referensi publik BPS.
                        Aktivitas, pembagian kewenangan, dan
                        bukti dukung perlu divalidasi terhadap
                        pedoman operasional KSA.
                    </span>

                </div>

                <!-- Navigation -->

                <div class="phase-navigation">

                    <button id="prevPhase"
                        ${activePhase === 0 ? "disabled" : ""}>

                        ${icon("arrow-left")}

                        ${
                          activePhase > 0
                            ? phases[activePhase - 1].title
                            : "Sebelumnya"
                        }

                    </button>

                    <button id="nextPhase"
                        ${activePhase === phases.length - 1 ? "disabled" : ""}>

                        ${
                          activePhase < phases.length - 1
                            ? phases[activePhase + 1].title
                            : "Selesai"
                        }

                        ${icon("arrow-right")}

                    </button>

                </div>

            </div>

        </div>

    `;

  document.getElementById("prevPhase").addEventListener("click", () => {
    selectPhase(activePhase - 1, true);
  });

  document.getElementById("nextPhase").addEventListener("click", () => {
    selectPhase(activePhase + 1, true);
  });

  initAccordion();

  refreshIcons();
}

/* ========================================
   ACCORDION INTERACTION
======================================== */

function initAccordion() {
  const accordions = document.querySelectorAll(".accordion-item");

  accordions.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      accordions.forEach((other) => {
        if (other !== item) {
          other.removeAttribute("open");
        }
      });
    });
  });
}

/* ========================================
   GENERATE TEAM SECTION
======================================== */

function renderTeam() {
  const teamGrid = document.getElementById("teamGrid");

  teamGrid.innerHTML = teamMembers
    .map(
      (member) => `

        <article class="team-card reveal">

            <div class="team-photo">

                <img
                    src="${member.photo}"
                    alt="${member.name}"
                    loading="lazy"
                    onerror="this.hidden=true">

                <div class="team-placeholder">
                    ${icon("user-round")}
                </div>

            </div>

            <h3>${member.name}</h3>

            <p>${member.role}</p>

        </article>

    `,
    )
    .join("");
}

/* ========================================
   NAVBAR & MOBILE MENU
======================================== */

function initNavbar() {
  const navbar = document.getElementById("navbar");

  const menu = document.getElementById("navMenu");

  const toggle = document.getElementById("menuToggle");

  function updateNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }

  function openMenu() {
    menu.classList.add("open");
    navbar.classList.add("menu-open");
    document.body.style.overflow = "hidden";

    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Tutup menu");
    toggle.innerHTML = icon("x");
    refreshIcons();
  }

  function closeMenu() {
    menu.classList.remove("open");
    navbar.classList.remove("menu-open");
    document.body.style.overflow = "";

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka menu");
    toggle.innerHTML = icon("menu");
    refreshIcons();
  }

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("scroll", updateNavbar, { passive: true });

  updateNavbar();
}

/* ========================================
   ACTIVE NAVIGATION ON SCROLL
======================================== */

function initActiveNavigation() {
  const links = document.querySelectorAll(".nav-link");

  const sections = Array.from(links)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveLink() {
    let currentSection = "beranda";

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 180) {
        currentSection = section.id;
      }
    });

    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });

  updateActiveLink();
}

/* ========================================
   SCROLL REVEAL
======================================== */

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reducedMotion.matches) {
    elements.forEach((element) => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.1,
    },
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  document.documentElement.classList.add("js");
}

/* ========================================
   INITIALIZE WEBSITE
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Render animated orbit
  renderOrbit();

  // Enable orbit controls
  initOrbitControl();

  // Render phase cards
  renderPhaseCards();

  // Render default phase
  renderPhaseDetail();

  // Render team members
  renderTeam();

  // Navbar interaction
  initNavbar();

  // Active navigation
  initActiveNavigation();

  // Scroll animation
  initScrollReveal();

  // Calculate total subprocesses
  const total = phases.reduce((sum, phase) => sum + phase.subs.length, 0);

  document.getElementById("subprocessCount").textContent = total;

  // Update footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Generate Lucide icons
  refreshIcons();
});
