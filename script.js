const icons = {
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',

  design:
    '<path d="m12 3 8 18M12 3 4 21M6 16h12M12 3v5"/><circle cx="12" cy="3" r="1"/>',

  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M10 2h4l1 3 3 1 3-1 2 4-3 2v3l3 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 3-2v-3L1 9l2-4 3 1 3-1z" transform="translate(1 1) scale(.92)"/>',

  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',

  database:
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',

  chart: '<path d="M3 3v18h18M7 17l5-6 4 2 5-8M17 5h4v4"/>',

  megaphone: '<path d="M3 9v6h5l12 5V4L8 9zM8 15l2 6h4l-2-5M8 9v6"/>',

  clipboard:
    '<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 14 2 2 5-6"/>',

  workflow:
    '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v9h9M15 6h6v6M12 6h9"/>',

  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',

  satellite:
    '<path d="m7 7 5-5 5 5-5 5zM3 11l4-4 5 5-4 4zM12 12l4-4 5 5-4 4zM5 19c0-5 4-9 9-9M5 23c0-8 6-14 14-14"/>',

  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h2M12 14h2M7 17h2"/>',

  layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',

  book: '<path d="M12 5v16M12 5C8 2 4 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-2-1-6-2-10 1z"/>',

  folder:
    '<path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 9h18"/>',

  file: '<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 14l2 2 5-5"/>',

  users:
    '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v2"/>',

  user: '<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',

  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',

  pause: '<path d="M9 5v14M15 5v14"/>',

  play: '<path d="m7 4 14 8-14 8z"/>',
};

const phases = [
  {
    title: "Specify Needs",
    subtitle: "Identifikasi Kebutuhan",
    icon: "target",

    description:
      "Mengidentifikasi kebutuhan statistik yang mendasari penyelenggaraan Survei KSA, mencakup kebutuhan pengguna, tujuan statistik, konsep, dan ketersediaan sumber data.",

    input: "Kebutuhan statistik pertanian",
    process: "Identifikasi dan perumusan kebutuhan",
    output: "Rumusan kebutuhan statistik KSA",

    role: "BPS Pusat dan pemangku kepentingan terkait, dengan masukan satuan kerja daerah sesuai kewenangan.",

    subs: [
      [
        "Identify needs",
        "Identifikasi Kebutuhan",
        "Mengidentifikasi kebutuhan data luas panen padi yang objektif, akurat, dan tepat waktu untuk mendukung kebijakan pangan dan pertanian.",
        "Rumusan kebutuhan statistik luas panen padi.",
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
        "Mengidentifikasi konsep statistik yang dibutuhkan, seperti luas panen, fase pertumbuhan tanaman padi, dan kondisi lahan pertanian.",
        "Daftar konsep statistik.",
        "Dokumen konsep dan definisi.",
      ],
      [
        "Check data availability and suitability",
        "Pemeriksaan Ketersediaan dan Kesesuaian Data",
        "Meninjau ketersediaan sumber data pertanian, peta lahan, citra geospasial, serta kesesuaiannya dengan kebutuhan estimasi luas panen.",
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

  {
    title: "Design",
    subtitle: "Perancangan",
    icon: "design",

    description:
      "Merancang metodologi, instrumen, kerangka sampel, variabel, serta mekanisme pengumpulan, pengolahan, analisis, dan penyajian statistik KSA.",

    input: "Rumusan kebutuhan statistik",
    process: "Perancangan metodologi dan sistem",
    output: "Rancangan penyelenggaraan KSA",

    role: "Tim metodologi dan tim statistik tanaman pangan, dengan masukan dari satuan kerja terkait.",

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
        "Merancang prosedur validasi, estimasi luas fase tanaman, penanganan data bermasalah, dan metode analisis hasil KSA.",
        "Rancangan metode pengolahan dan analisis.",
        "Dokumen metodologi estimasi dan aturan validasi.",
      ],
      [
        "Design production systems and workflows",
        "Perancangan Sistem Produksi dan Alur Kerja",
        "Merancang hubungan sistem pendataan, pengawasan, pengolahan, analisis, diseminasi, dan pembagian peran pelaksana kegiatan.",
        "Rancangan sistem dan alur kerja KSA.",
        "Diagram proses bisnis dan spesifikasi sistem.",
      ],
    ],
  },

  {
    title: "Build",
    subtitle: "Implementasi Rancangan",
    icon: "settings",

    description:
      "Menyiapkan, mengembangkan, menggunakan kembali, mengintegrasikan, dan menguji instrumen serta sistem produksi statistik sebelum digunakan dalam penyelenggaraan Survei KSA.",

    input: "Rancangan metodologi dan sistem",
    process: "Pembangunan dan pengujian sistem",
    output: "Sistem siap dioperasikan",

    role: "Tim pengembang sistem dan tim teknis KSA sesuai pembagian kewenangan.",

    subs: [
      [
        "Reuse or build collection instruments",
        "Penggunaan Kembali atau Pembangunan Instrumen",
        "Menyiapkan atau mengembangkan aplikasi pendataan untuk merekam identitas sampel, fase tanaman, lokasi, dan dokumentasi pengamatan.",
        "Instrumen pengumpulan data yang siap diuji.",
        "Dokumentasi aplikasi dan hasil pengujian instrumen.",
      ],
      [
        "Reuse or build processing and analysis components",
        "Pembangunan Komponen Pengolahan dan Analisis",
        "Menyiapkan atau menggunakan kembali komponen sistem untuk pemeriksaan data, validasi, penghitungan estimasi, dan analisis hasil KSA.",
        "Komponen pengolahan dan analisis.",
        "Dokumentasi sistem dan program pengolahan.",
      ],
      [
        "Reuse or build dissemination components",
        "Pembangunan Komponen Diseminasi",
        "Menyiapkan komponen penyajian statistik seperti format tabel, sistem publikasi, dan visualisasi data.",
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
        "Menguji fungsi aplikasi, pengiriman data, integrasi sistem, serta komponen pengolahan untuk memastikan kesesuaiannya dengan rancangan.",
        "Hasil pengujian teknis sistem.",
        "Dokumen pengujian dan daftar perbaikan.",
      ],
      [
        "Test statistical business process",
        "Pengujian Proses Bisnis Statistik",
        "Melakukan uji coba proses bisnis ketika diperlukan, mulai dari pengamatan lapangan hingga pengolahan dan analisis hasil.",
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

  {
    title: "Collect",
    subtitle: "Pengumpulan Data",
    icon: "map",

    description:
      "Melaksanakan pengumpulan data melalui pengamatan langsung terhadap kondisi dan fase pertumbuhan tanaman padi pada titik sampel yang telah ditetapkan.",

    input: "Sampel, petugas, dan aplikasi",
    process: "Pengamatan dan pengumpulan data",
    output: "Data hasil pengamatan KSA",

    role: "BPS Pusat, BPS Provinsi, BPS Kabupaten/Kota, petugas pengamatan, dan pengawas KSA sesuai pembagian tugas.",

    subs: [
      [
        "Create frame and select sample",
        "Penyiapan Kerangka dan Pemilihan Sampel",
        "Menyiapkan kerangka sampel area dan menetapkan sampel segmen serta titik pengamatan sesuai metodologi. Pada pengamatan rutin, sampel yang telah ditetapkan dapat digunakan kembali sesuai ketentuan.",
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
        "Petugas mengunjungi titik sampel, mengidentifikasi fase pertumbuhan tanaman padi, mengambil foto amatan, mencatat hasil pengamatan, dan mengirimkan data melalui aplikasi. Pengawas melakukan monitoring pelaksanaan pendataan.",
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
        "Memastikan klasifikasi dan kode fase pengamatan, identitas wilayah, serta kategori data sesuai standar yang telah ditetapkan.",
        "Data dengan klasifikasi dan kode yang konsisten.",
        "Daftar kode dan pedoman klasifikasi.",
      ],
      [
        "Review and validate",
        "Pemeriksaan dan Validasi",
        "Memeriksa kelengkapan, konsistensi fase tanaman, kemungkinan duplikasi, perubahan tidak wajar, dan kesesuaian hasil pengamatan.",
        "Daftar data valid dan data yang perlu ditindaklanjuti.",
        "Rekap validasi dan daftar anomali.",
      ],
      [
        "Edit and impute",
        "Penyuntingan dan Imputasi",
        "Menindaklanjuti data bermasalah melalui koreksi atau metode penanganan data hilang sesuai pedoman. Penerapan imputasi secara khusus dalam KSA masih perlu dikonfirmasi.",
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
        "Menyelesaikan pengolahan serta menyiapkan dataset dan tabel hasil estimasi sebagai masukan pada fase analisis.",
        "Dataset dan tabel hasil pengolahan.",
        "File hasil pengolahan dan rekap finalisasi.",
      ],
    ],
  },

  {
    title: "Analyse",
    subtitle: "Analisis Data",
    icon: "chart",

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

  {
    title: "Disseminate",
    subtitle: "Diseminasi",
    icon: "megaphone",

    description:
      "Menyajikan dan menyebarluaskan hasil statistik KSA melalui produk statistik dan kanal informasi yang dapat diakses oleh pengguna.",

    input: "Hasil statistik tervalidasi",
    process: "Penyajian dan publikasi",
    output: "Produk statistik untuk pengguna",

    role: "Tim statistik tanaman pangan dan tim diseminasi BPS sesuai pembagian kewenangan.",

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
        "Menyusun produk statistik seperti Berita Resmi Statistik, publikasi luas panen dan produksi padi, tabel, serta infografis. Statistik produksi padi menggabungkan estimasi luas panen dengan informasi produktivitas.",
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
        "Menyampaikan informasi mengenai ketersediaan hasil statistik kepada masyarakat melalui website, media sosial, dan kegiatan komunikasi statistik.",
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

  {
    title: "Evaluate",
    subtitle: "Evaluasi",
    icon: "clipboard",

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
        "Mengumpulkan informasi mengenai capaian pendataan, kendala lapangan, kualitas data, performa sistem, serta masukan petugas dan pengguna.",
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

let activePhase = 0;
let orbitPaused = false;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const mobileScreen = window.matchMedia("(max-width: 760px)");

function icon(name) {
  return `
        <svg class="icon"
             viewBox="0 0 24 24"
             aria-hidden="true"
             xmlns="http://www.w3.org/2000/svg">
            ${icons[name] || icons.info}
        </svg>
    `;
}

function renderIcons() {
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = icon(element.dataset.icon);
  });
}

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function scrollToElement(element) {
  if (!element) return;

  element.scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth",
    block: "start",
  });
}

function renderOrbit() {
  const rotor = document.getElementById("orbitRotor");

  rotor.innerHTML = phases
    .map(
      (phase, index) => `

            <div class="orbit-slot"
                 style="--angle:${index * 45}deg">

                <div class="orbit-counter">

                    <button
                        class="orbit-node"
                        type="button"
                        data-orbit-phase="${index}"
                        aria-label="Jelajahi fase ${index + 1}: ${phase.title}">

                        ${icon(phase.icon)}

                        <strong>
                            ${formatNumber(index + 1)}
                        </strong>

                        <span>
                            ${phase.title}
                        </span>

                    </button>

                </div>

            </div>

        `,
    )
    .join("");

  rotor.querySelectorAll("[data-orbit-phase]").forEach((button) => {
    button.addEventListener("click", () => {
      selectPhase(Number(button.dataset.orbitPhase), true);
    });
  });
}

function initOrbitControl() {
  const stage = document.getElementById("orbitStage");

  const control = document.getElementById("orbitControl");

  function updateOrbit() {
    stage.classList.toggle("paused", orbitPaused || reducedMotion.matches);

    control.hidden = reducedMotion.matches;

    control.setAttribute("aria-pressed", String(orbitPaused));

    control.innerHTML = orbitPaused
      ? `
                ${icon("play")}
                <span>Putar animasi</span>
              `
      : `
                ${icon("pause")}
                <span>Jeda animasi</span>
              `;
  }

  control.addEventListener("click", () => {
    orbitPaused = !orbitPaused;

    updateOrbit();
  });

  reducedMotion.addEventListener("change", updateOrbit);

  updateOrbit();
}

function renderPhaseCards() {
  const phaseGrid = document.getElementById("phaseGrid");

  phaseGrid.innerHTML = phases
    .map(
      (phase, index) => `

            <button

                type="button"

                class="phase-card ${activePhase === index ? "active" : ""}"

                data-phase="${index}"

                aria-label="Fase ${index + 1}: ${phase.title}"

                aria-pressed="${activePhase === index}"

                aria-controls="phaseDetail"

                title="${phase.title}">

                <div class="phase-icon">

                    ${icon(phase.icon)}

                </div>

                <div class="phase-card-info">

                    <strong>
                        ${formatNumber(index + 1)}.
                        ${phase.title}
                    </strong>

                    <small>
                        ${phase.subs.length} Subproses
                    </small>

                </div>

                <span class="mobile-phase-label">

                    Fase ${index + 1}

                </span>

                <span class="phase-indicator">

                    › 

                </span>

            </button>

        `,
    )
    .join("");

  phaseGrid.querySelectorAll("[data-phase]").forEach((button) => {
    button.addEventListener("click", () => {
      selectPhase(Number(button.dataset.phase), true);
    });
  });
}

function selectPhase(index, shouldScroll = false) {
  if (!Number.isInteger(index) || index < 0 || index >= phases.length) {
    return;
  }

  activePhase = index;

  document.querySelectorAll(".phase-card[data-phase]").forEach((card) => {
    const isActive = Number(card.dataset.phase) === index;

    card.classList.toggle("active", isActive);

    card.setAttribute("aria-pressed", String(isActive));
  });

  const mobileCounter = document.getElementById("mobilePhaseCounter");

  mobileCounter.textContent = `${index + 1} / ${phases.length}`;

  renderPhaseDetail();

  if (shouldScroll) {
    scrollToElement(document.getElementById("explorerLayout"));
  }
}

function renderPhaseDetail() {
  const phase = phases[activePhase];

  const detail = document.getElementById("phaseDetail");

  const subprocesses = phase.subs
    .map(
      (sub, index) => `

            <details
                class="accordion-item"
                ${index === 0 ? "open" : ""}>

                <summary>

                    <span class="sub-number">

                        ${activePhase + 1}.${index + 1}

                    </span>

                    <span class="sub-title">

                        <strong>${sub[0]}</strong>

                        <small>${sub[1]}</small>

                    </span>

                    <span class="accordion-chevron"
                          aria-hidden="true">

                        ⌄

                    </span>

                </summary>

                <div class="accordion-content">

                    <h4>Implementasi dalam Survei KSA</h4>

                    <p>${sub[2]}</p>

                    <div class="sub-info-grid">

                        <div class="sub-info">

                            ${icon("file")}

                            <strong>Output</strong>

                            <p>${sub[3]}</p>

                        </div>

                        <div class="sub-info">

                            ${icon("folder")}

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
                        / ${formatNumber(phases.length)}

                    </small>

                    <h3>${phase.title}</h3>

                    <p>${phase.subtitle}</p>

                </div>

                <span class="phase-watermark"
                      aria-hidden="true">

                    ${formatNumber(activePhase + 1)}

                </span>

            </div>

            <div class="phase-body">

                <p class="phase-description">

                    ${phase.description}

                </p>

                <div class="ipo-grid">

                    <div class="ipo-box">

                        ${icon("folder")}

                        <small>INPUT</small>

                        <p>${phase.input}</p>

                    </div>

                    <span class="ipo-arrow"
                          aria-hidden="true">

                        →

                    </span>

                    <div class="ipo-box process">

                        ${icon("workflow")}

                        <small>PROCESS</small>

                        <p>${phase.process}</p>

                    </div>

                    <span class="ipo-arrow"
                          aria-hidden="true">

                        →

                    </span>

                    <div class="ipo-box">

                        ${icon("file")}

                        <small>OUTPUT</small>

                        <p>${phase.output}</p>

                    </div>

                </div>

                <div class="subprocess-heading">

                    <h3>Eksplorasi Subproses</h3>

                    <span>

                        ${phase.subs.length} Subproses

                    </span>

                </div>

                <div class="accordion-list">

                    ${subprocesses}

                </div>

                <div class="sub-info phase-role">

                    ${icon("users")}

                    <strong>Pelaksana / Pihak Terkait</strong>

                    <p>${phase.role}</p>

                </div>

                <div class="draft-note">

                    ${icon("info")}

                    <span>

                        Pemetaan awal berdasarkan GSBPM 5.2
                        dan referensi publik BPS. Implementasi,
                        pembagian kewenangan, dan bukti dukung
                        perlu divalidasi terhadap pedoman
                        operasional KSA. Tidak semua subproses
                        harus dilaksanakan kembali setiap bulan.

                    </span>

                </div>

                <div class="phase-navigation">

                    <button
                        type="button"
                        id="prevPhase"
                        ${activePhase === 0 ? "disabled" : ""}>

                        <span>←</span>

                        ${
                          activePhase > 0
                            ? phases[activePhase - 1].title
                            : "Sebelumnya"
                        }

                    </button>

                    <button
                        type="button"
                        id="nextPhase"
                        ${activePhase === phases.length - 1 ? "disabled" : ""}>

                        ${
                          activePhase < phases.length - 1
                            ? phases[activePhase + 1].title
                            : "Selesai"
                        }

                        <span>→</span>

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
}

function initAccordion() {
  const accordions = Array.from(document.querySelectorAll(".accordion-item"));

  accordions.forEach((item) => {
    item.querySelector("summary").addEventListener("click", () => {
      const willOpen = !item.open;

      if (!willOpen) return;

      requestAnimationFrame(() => {
        if (!item.open) return;

        accordions.forEach((other) => {
          if (other !== item) {
            other.open = false;
          }
        });

        requestAnimationFrame(() => {
          const navbar = document.getElementById("navbar");

          const sidebar = document.getElementById("phaseSidebar");

          const navbarBottom = navbar.getBoundingClientRect().bottom;

          const sidebarPosition = getComputedStyle(sidebar).position;

          const compactNavigation =
            window.innerWidth <= 960 && sidebarPosition === "sticky";

          const visibleTop = compactNavigation
            ? Math.max(navbarBottom, sidebar.getBoundingClientRect().bottom) +
              12
            : navbarBottom + 12;

          const itemTop = item.getBoundingClientRect().top;

          if (itemTop < visibleTop) {
            window.scrollBy({
              top: itemTop - visibleTop,

              behavior: reducedMotion.matches ? "instant" : "smooth",
            });
          }
        });
      });
    });
  });
}

function renderTeam() {
  const teamGrid = document.getElementById("teamGrid");

  teamGrid.innerHTML = teamMembers
    .map(
      (member, index) => `

            <article class="team-card reveal">

                <div class="team-photo">

                    <span class="team-number">

                        ${formatNumber(index + 1)}

                    </span>

                    <img

                        src="${escapeHTML(member.photo)}"

                        alt="${escapeHTML(member.name)}"

                        loading="lazy"

                        decoding="async"

                    >

                    <div class="team-placeholder">

                        ${icon("user")}

                    </div>

                </div>

                <h3>

                    ${escapeHTML(member.name)}

                </h3>

                <p>

                    ${escapeHTML(member.role)}

                </p>

            </article>

        `,
    )
    .join("");

  teamGrid.querySelectorAll("img").forEach((image) => {
    function handleError() {
      image.hidden = true;
    }

    image.addEventListener("error", handleError);

    if (image.complete && image.naturalWidth === 0) {
      handleError();
    }
  });
}

function initNavbar() {
  const navbar = document.getElementById("navbar");

  const menu = document.getElementById("navMenu");

  const toggle = document.getElementById("menuToggle");

  const main = document.querySelector("main");

  const footer = document.querySelector("footer");

  const brand = navbar.querySelector(".brand");

  function updateNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }

  function openMenu() {
    if (!mobileScreen.matches) return;

    menu.classList.add("open");

    menu.scrollTop = 0;

    navbar.classList.add("menu-open");

    document.body.classList.add("menu-locked");

    main.inert = true;

    footer.inert = true;

    toggle.setAttribute("aria-expanded", "true");

    toggle.setAttribute("aria-label", "Tutup menu");
  }

  function closeMenu(returnFocus = false) {
    menu.classList.remove("open");

    navbar.classList.remove("menu-open");

    document.body.classList.remove("menu-locked");

    main.inert = false;

    footer.inert = false;

    toggle.setAttribute("aria-expanded", "false");

    toggle.setAttribute("aria-label", "Buka menu");

    if (returnFocus && mobileScreen.matches) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("open")) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu(true);
    });
  });

  brand.addEventListener("click", () => {
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (!menu.classList.contains("open")) {
      return;
    }

    if (event.key === "Escape") {
      closeMenu(true);
    }

    if (event.key === "Tab") {
      const focusable = [brand, ...menu.querySelectorAll("a"), toggle];

      const first = focusable[0];

      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();

        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();

        first.focus();
      }
    }
  });

  mobileScreen.addEventListener("change", (event) => {
    if (!event.matches) {
      closeMenu();
    }
  });

  window.addEventListener(
    "scroll",

    updateNavbar,

    { passive: true },
  );

  updateNavbar();
}

function initActiveNavigation() {
  const links = Array.from(document.querySelectorAll(".nav-link"));

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let scheduled = false;

  function updateActiveLink() {
    let currentSection = "beranda";

    const navbarHeight = document.getElementById("navbar").offsetHeight;

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= navbarHeight + 65) {
        currentSection = section.id;
      }
    });

    const documentHeight = document.documentElement.scrollHeight;

    if (window.scrollY + window.innerHeight >= documentHeight - 10) {
      currentSection = "team";
    }

    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    scheduled = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;

        requestAnimationFrame(updateActiveLink);
      }
    },
    { passive: true },
  );

  updateActiveLink();
}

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
      threshold: 0.08,
    },
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  document.documentElement.classList.add("js");
}

document.addEventListener("DOMContentLoaded", () => {
  renderIcons();

  renderOrbit();

  initOrbitControl();

  renderPhaseCards();

  renderPhaseDetail();

  renderTeam();

  initNavbar();

  initActiveNavigation();

  initScrollReveal();

  const subprocessCount = phases.reduce(
    (total, phase) => total + phase.subs.length,

    0,
  );

  document.getElementById("subprocessCount").textContent = subprocessCount;

  document.getElementById("year").textContent = new Date().getFullYear();
});
