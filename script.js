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
  image:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
  expand: '<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};

const phases = [
  {
    title: "Specify Needs",
    subtitle: "Identifikasi Kebutuhan",
    icon: "target",
    activities: [
      "Mengidentifikasi kebutuhan data luas panen, fase tanaman, dan potensi panen.",
      "Mengidentifikasi kebutuhan data untuk kebijakan pangan.",
      "Menetapkan tujuan, cakupan, serta konsep.",
    ],
    role: "BPS RI, BPS daerah, dan pengguna data sesuai kebutuhan.",
    output: "Rumusan kebutuhan dan tujuan.",
  },
  {
    title: "Design",
    subtitle: "Perancangan",
    icon: "design",
    activities: [
      "Merancang kerangka area, segmen, dan subsegmen.",
      "Merancang klasifikasi fase tanaman dan metode amatan.",
      "Merancang metode estimasi, instrumen, dan keluaran.",
    ],
    role: "Tim metodologi dan statistik tanaman pangan BPS RI.",
    output: "Desain sampel dan pengumpulan.",
  },
  {
    title: "Build",
    subtitle: "Pembangunan",
    icon: "settings",
    activities: [
      "Menyiapkan peta dan daftar sampel.",
      "Menyiapkan aplikasi dan pedoman pendataan.",
      "Menyiapkan sistem monitoring.",
      "Menguji komponen yang diperlukan.",
    ],
    role: "BPS RI, tim TI, dan BPS daerah sesuai peran.",
    output: "Sarana pendataan siap digunakan.",
  },
  {
    title: "Collect",
    subtitle: "Pengumpulan",
    icon: "map",
    activities: [
      "Melaksanakan briefing petugas.",
      "Mendatangi titik sampel.",
      "Mengidentifikasi fase tanaman.",
      "Mengambil foto amatan.",
      "Mengirim hasil amatan.",
      "Memeriksa dan memantau pendataan.",
    ],
    role: "BPS daerah, PML (pemeriksa), dan PPL (pendata).",
    output: "Hasil pengamatan bulanan.",
  },
  {
    title: "Process",
    subtitle: "Pengolahan",
    icon: "database",
    activities: [
      "Mengintegrasikan isian.",
      "Memeriksa foto dan konsistensi fase tanaman antarbulan.",
      "Melakukan konfirmasi anomali.",
      "Melakukan pengolahan dan estimasi luas panen.",
    ],
    role: "Tim pengolahan BPS, BPS daerah, dan pemeriksa sesuai kewenangan.",
    output: "Estimasi luas panen.",
  },
  {
    title: "Analyse",
    subtitle: "Analisis",
    icon: "chart",
    activities: [
      "Menguji kewajaran estimasi.",
      "Menganalisis pola panen.",
      "Menganalisis perubahan antarperiode dan antarwilayah.",
      "Menyiapkan narasi.",
    ],
    role: "Tim statistik tanaman pangan dan analisis.",
    output: "Tabel, analisis, dan angka siap reviu.",
  },
  {
    title: "Disseminate",
    subtitle: "Diseminasi",
    icon: "megaphone",
    activities: [
      "Menyiapkan tabel, Berita Resmi Statistik (BRS), grafik, dan metadata.",
      "Menyampaikan angka yang telah disetujui sesuai jadwal rilis.",
    ],
    role: "Tim substansi, pimpinan, dan diseminasi.",
    output: "Statistik resmi luas panen dan produksi terintegrasi.",
    note: "Produksi terintegrasi bukan keluaran KSA saja.",
  },
  {
    title: "Evaluate",
    subtitle: "Evaluasi",
    icon: "clipboard",
    activities: [
      "Mengevaluasi ketepatan amatan, foto, dan cakupan.",
      "Mengevaluasi ketepatan waktu, kendala akses, dan aplikasi.",
      "Merumuskan tindak lanjut.",
    ],
    role: "BPS RI, BPS daerah, PML (pemeriksa), dan PPL (pendata).",
    output: "Rekomendasi perbaikan.",
  },
];

const teamMembers = [
  {
    name: "Mudi",
    role: "Anggota Tim",
    photo: "assets/team/team-1.jpg",
  },
  {
    name: "Masdar",
    role: "Anggota Tim",
    photo: "assets/team/team-2.jpg",
  },
  {
    name: "Montoya",
    role: "Anggota Tim",
    photo: "assets/team/team-3.jpg",
  },
  {
    name: "Mita",
    role: "Anggota Tim",
    photo: "assets/team/team-4.jpg",
  },
  {
    name: "Anhar",
    role: "Anggota Tim",
    photo: "assets/team/team-5.jpg",
  },
  {
    name: "Kevin",
    role: "Anggota Tim",
    photo: "assets/team/team-6.jpg",
  },
  {
    name: "Dolin",
    role: "Anggota Tim",
    photo: "assets/team/team-7.jpg",
  },
  {
    name: "Yuyun",
    role: "Anggota Tim",
    photo: "assets/team/team-8.jpg",
  },
  {
    name: "Fadhil",
    role: "Anggota Tim",
    photo: "assets/team/team-9.jpg",
  },
  {
    name: "Tasya",
    role: "Anggota Tim",
    photo: "assets/team/team-10.jpg",
  },
  {
    name: "Nurul",
    role: "Anggota Tim",
    photo: "assets/team/team-11.jpg",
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
                        ${escapeHTML(phase.subtitle)}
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
  const activities = phase.activities
    .map(
      (activity, index) => `
    <li><span class="activity-number" aria-hidden="true">${formatNumber(index + 1)}</span><span>${escapeHTML(activity)}</span></li>
  `,
    )
    .join("");

  detail.innerHTML = `
    <div class="phase-enter">
      <div class="phase-banner">
        <div class="phase-banner-icon">${icon(phase.icon)}</div>
        <div class="phase-banner-text">
          <small>PHASE ${formatNumber(activePhase + 1)} / ${formatNumber(phases.length)}</small>
          <h3>${escapeHTML(phase.title)}</h3>
          <p>${escapeHTML(phase.subtitle)}</p>
        </div>
        <span class="phase-watermark" aria-hidden="true">${formatNumber(activePhase + 1)}</span>
      </div>
      <div class="phase-body">
        <h3 class="activity-heading">Kegiatan yang Dilaksanakan</h3>
        <ol class="activity-list">${activities}</ol>
        <div class="phase-facts">
          <div class="phase-fact">
            <span class="fact-icon">${icon("users")}</span>
            <div><h4>Pihak yang Terlibat</h4><p>${escapeHTML(phase.role)}</p></div>
          </div>
          <div class="phase-fact output-fact">
            <span class="fact-icon">${icon("file")}</span>
            <div><h4>Output Kegiatan</h4><p>${escapeHTML(phase.output)}</p>${phase.note ? `<small>${escapeHTML(phase.note)}</small>` : ""}</div>
          </div>
        </div>
        <div class="draft-note">
          ${icon("info")}
          <span>Sumber: hasil pengumpulan data GSBPM Survei KSA, halaman ${activePhase < 4 ? "3" : "4"}; <a href="https://unece.github.io/GSBPM-5.2/" target="_blank" rel="noopener">GSBPM 5.2 UNECE</a> dan metadata BPS. Pemetaan disajikan pada tingkat fase, bukan prosedur operasional lengkap.</span>
        </div>
        <div class="phase-navigation">
          <button type="button" id="prevPhase" ${activePhase === 0 ? "disabled" : ""}><span aria-hidden="true">←</span>${activePhase > 0 ? escapeHTML(phases[activePhase - 1].title) : "Sebelumnya"}</button>
          <button type="button" id="nextPhase" ${activePhase === phases.length - 1 ? "disabled" : ""}>${activePhase < phases.length - 1 ? escapeHTML(phases[activePhase + 1].title) : "Selesai"}<span aria-hidden="true">→</span></button>
        </div>
      </div>
    </div>
  `;
  document
    .getElementById("prevPhase")
    .addEventListener("click", () => selectPhase(activePhase - 1, true));
  document
    .getElementById("nextPhase")
    .addEventListener("click", () => selectPhase(activePhase + 1, true));
}

function renderTeam() {
  const grid = document.getElementById("teamGrid");
  const stage = document.getElementById("teamStage");
  const carousel = document.getElementById("teamCarousel");
  const display = document.getElementById("teamDisplay");
  const toggle = document.getElementById("teamViewToggle");
  const label = document.getElementById("teamViewLabel");
  const countLabel = document.getElementById("teamViewCount");
  const pause = document.getElementById("teamPause");
  const counter = document.getElementById("teamCounter");
  const dotsContainer = document.getElementById("teamDots");
  const count = teamMembers.length;
  const mod = (n) => ((n % count) + count) % count;
  const ease = (n) => n * n * (3 - 2 * n);
  const durations = { hold: 1400, retract: 300, rotate: 1100, advance: 400 };
  let position = 0;
  let boost = 1;
  let target = 0;
  let segment = "hold";
  let elapsed = 0;
  let startPosition = 0;
  let startBoost = 1;
  let expanded = false;
  let playing = !reducedMotion.matches;
  let manual = false;
  let visible = true;
  let frameId = 0;
  let lastTime = null;
  let width = 0;
  let height = 0;
  let frontY = 0;
  let selected = -1;
  let gesture = null;
  let suppressClick = false;

  function memberContent(member, index) {
    return `
      <div class="team-photo">
        <span class="team-number">${formatNumber(index + 1)}</span>
        <img src="${escapeHTML(member.photo)}" alt="${escapeHTML(member.name)}" loading="lazy" decoding="async" draggable="false">
        <div class="team-placeholder">${icon("user")}</div>
      </div>
      <h3>${escapeHTML(member.name)}</h3>
      <p>${escapeHTML(member.role)}</p>
    `;
  }

  grid.innerHTML = teamMembers
    .map(
      (member, index) => `
    <article class="team-card">${memberContent(member, index)}</article>
  `,
    )
    .join("");

  stage.innerHTML = teamMembers
    .map(
      (member, index) => `
    <article class="team-carousel-card" data-member="${index}" aria-label="${escapeHTML(member.name)}">
      ${memberContent(member, index)}
    </article>
  `,
    )
    .join("");

  dotsContainer.innerHTML = teamMembers
    .map(
      (member, index) => `
    <button class="team-dot" type="button" aria-label="Sorot ${escapeHTML(member.name)}" data-member="${index}"></button>
  `,
    )
    .join("");

  display.querySelectorAll("img").forEach((image) => {
    const hideImage = () => {
      image.hidden = true;
    };
    image.addEventListener("error", hideImage);
    if (image.complete && image.naturalWidth === 0) hideImage();
  });

  const cards = Array.from(stage.children);
  const dots = Array.from(dotsContainer.children);
  countLabel.textContent = count;

  function draw() {
    if (!width || !height || expanded) return;
    const compact = width < 620;
    const radiusX = width * (compact ? 0.32 : 0.355);
    const radiusY = height * 0.105;
    const depthMax = compact ? 105 : 135;
    const anchorY = height * (mobileScreen.matches ? 0.43 : 0.4);
    const originY = height * 0.48;
    const maxProjection = 1000 / (1000 - depthMax);
    const maxScale = 1.09 * maxProjection;

    cards.forEach((card, index) => {
      const angle = ((index - position) * 2 * Math.PI) / count;
      const cosine = Math.cos(angle);
      const sine = Math.sin(angle);
      const depth = (1 + cosine) / 2;
      const spotlight = Math.pow(depth, 22) * boost;
      const z = -175 + depth * 175 + spotlight * depthMax;
      const projection = 1000 / (1000 - z);
      const x = sine * radiusX * projection;
      const y =
        originY +
        (anchorY + cosine * radiusY + spotlight * 9 - originY) * projection -
        frontY;
      const scale = Math.min(
        1,
        ((0.43 + depth * 0.47 + spotlight * 0.19) * projection) / maxScale,
      );
      const scaleX = scale * Math.cos((sine * 14 * Math.PI) / 180);
      const focused = depth > 0.999999 && boost >= 0.999999;
      card.style.transform = focused
        ? "none"
        : `translate(${x}px, ${y}px) scale(${scaleX}, ${scale})`;
      card.style.opacity = 0.3 + 0.7 * Math.min(1, depth / 0.72);
      card.style.zIndex = Math.round(depth * 1000);
      card.style.boxShadow = `0 ${5 + spotlight * 18}px ${10 + spotlight * 24}px rgba(18, 61, 53, ${0.04 + spotlight * 0.17})`;
    });

    const active = mod(Math.round(position));
    if (active !== selected) {
      selected = active;
      counter.textContent = `${formatNumber(active + 1)} / ${formatNumber(count)}`;
      dots.forEach((dot, index) => {
        if (index === active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }
  }

  function measure() {
    if (expanded) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width || !height) return;
    const anchorY = height * (mobileScreen.matches ? 0.43 : 0.4);
    const originY = height * 0.48;
    const depthMax = width < 620 ? 105 : 135;
    frontY =
      originY +
      ((anchorY + height * 0.105 + 9 - originY) * 1000) / (1000 - depthMax);
    const sizes = cards.map((card) => [card.offsetWidth, card.offsetHeight]);
    cards.forEach((card, index) => {
      card.style.left = `${Math.round((width - sizes[index][0]) / 2)}px`;
      card.style.top = `${Math.round(frontY - sizes[index][1] / 2)}px`;
    });
    draw();
  }

  function beginSegment(name) {
    segment = name;
    elapsed = 0;
    startPosition = position;
    startBoost = boost;
  }

  function nextSegment() {
    if (segment === "hold") {
      target = Math.round(position) + 1;
      beginSegment("retract");
    } else if (segment === "retract") {
      boost = 0;
      beginSegment("rotate");
    } else if (segment === "rotate") {
      position = target;
      beginSegment("advance");
    } else {
      position = mod(Math.round(target));
      target = position;
      boost = 1;
      manual = false;
      beginSegment("hold");
    }
  }

  function canAnimate() {
    return (
      !expanded &&
      visible &&
      !document.hidden &&
      !reducedMotion.matches &&
      (playing || manual)
    );
  }

  function schedule() {
    if (canAnimate() && !frameId) frameId = requestAnimationFrame(tick);
  }

  function stopFrame() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    lastTime = null;
  }

  function tick(time) {
    frameId = 0;
    if (!canAnimate()) {
      lastTime = null;
      return;
    }
    const dt = lastTime === null ? 0 : Math.min(time - lastTime, 60);
    lastTime = time;
    elapsed = Math.min(elapsed + dt, durations[segment]);
    const progress = ease(elapsed / durations[segment]);
    if (segment === "retract") boost = startBoost * (1 - progress);
    if (segment === "rotate")
      position = startPosition + (target - startPosition) * progress;
    if (segment === "advance") boost = startBoost + (1 - startBoost) * progress;
    if (elapsed >= durations[segment]) nextSegment();
    draw();
    if (canAnimate()) schedule();
    else lastTime = null;
  }

  function goTo(destination) {
    if (expanded) return;
    if (reducedMotion.matches) {
      position = mod(Math.round(destination));
      target = position;
      boost = 1;
      manual = false;
      beginSegment("hold");
      draw();
      return;
    }
    target = destination;
    manual = true;
    beginSegment("retract");
    lastTime = null;
    schedule();
  }

  function selectMember(index) {
    const nearest = Math.round(position);
    let difference = mod(index - mod(nearest));
    if (difference > count / 2) difference -= count;
    goTo(nearest + difference);
  }

  function move(direction) {
    const base = manual ? target : Math.round(position);
    goTo(base + direction);
  }

  function syncPause() {
    pause.hidden = reducedMotion.matches;
    pause.innerHTML = icon(playing ? "pause" : "play");
    pause.setAttribute(
      "aria-label",
      playing ? "Jeda animasi" : "Putar animasi",
    );
    pause.setAttribute("aria-pressed", String(!playing));
  }

  document.getElementById("teamPrev").addEventListener("click", () => move(-1));
  document.getElementById("teamNext").addEventListener("click", () => move(1));
  pause.addEventListener("click", () => {
    playing = !playing;
    if (!playing) {
      manual = false;
      stopFrame();
    } else {
      schedule();
    }
    syncPause();
  });

  dots.forEach((dot, index) =>
    dot.addEventListener("click", () => selectMember(index)),
  );
  cards.forEach((card, index) =>
    card.addEventListener("click", () => {
      if (!suppressClick) selectMember(index);
    }),
  );

  carousel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  });

  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = { x: event.clientX, y: event.clientY, id: event.pointerId };
    suppressClick = false;
  });

  stage.addEventListener("pointerup", (event) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      move(dx < 0 ? 1 : -1);
      setTimeout(() => {
        suppressClick = false;
      }, 350);
    }
  });

  stage.addEventListener("pointercancel", () => {
    gesture = null;
  });

  toggle.addEventListener("click", () => {
    expanded = !expanded;
    display.classList.toggle("is-expanded", expanded);
    carousel.hidden = expanded;
    grid.hidden = !expanded;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.firstElementChild.innerHTML = expanded
      ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h6V3m12 6h-6V3M3 15h6v6m12-6h-6v6"/></svg>'
      : icon("expand");
    label.textContent = expanded
      ? "Kembali ke Carousel"
      : "Lihat Semua Anggota";
    countLabel.hidden = expanded;
    if (expanded) {
      stopFrame();
      position = mod(Math.round(position));
      target = position;
      boost = 1;
      manual = false;
      beginSegment("hold");
    } else {
      playing = !reducedMotion.matches;
      syncPause();
      measure();
      schedule();
    }
  });

  reducedMotion.addEventListener("change", () => {
    playing = !reducedMotion.matches;
    manual = false;
    position = mod(Math.round(position));
    target = position;
    boost = 1;
    beginSegment("hold");
    stopFrame();
    syncPause();
    draw();
    schedule();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopFrame();
    else schedule();
  });

  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(stage);
  else window.addEventListener("resize", measure);
  if (document.fonts) document.fonts.ready.then(measure);

  if ("IntersectionObserver" in window) {
    visible = false;
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
        else stopFrame();
      },
      { threshold: 0.05 },
    ).observe(stage);
  }

  syncPause();
  measure();
  schedule();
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

function initInfographic() {
  const image = document.getElementById("infographicImage");
  const openLink = document.getElementById("infographicOpen");
  const placeholder = document.getElementById("infographicPlaceholder");
  const expand = document.getElementById("infographicExpand");
  const download = document.getElementById("infographicDownload");
  const dialog = document.getElementById("infographicDialog");
  const full = document.getElementById("infographicFull");
  const viewport = document.getElementById("infographicViewport");
  const zoomIn = document.getElementById("zoomIn");
  const zoomOut = document.getElementById("zoomOut");
  const reset = document.getElementById("zoomReset");
  const levels = [1, 1.5, 2, 3, 4, 6, 8];
  let level = 0;
  let trigger = null;

  function syncImage() {
    const ready = image.complete && image.naturalWidth > 0;
    openLink.hidden = !ready;
    placeholder.hidden = ready;
    expand.disabled = !ready;
    download.hidden = !ready;
    download.setAttribute("aria-disabled", String(!ready));
    if (ready) {
      const path = image.currentSrc || image.src;
      openLink.href = path;
      download.href = path;
      document.getElementById("dialogDownload").href = path;
    }
  }

  function resizeImage(preserveCenter = false) {
    if (!dialog.open || !image.naturalWidth) return;
    const oldWidth = full.offsetWidth;
    const oldHeight = full.offsetHeight;
    const centerX = oldWidth
      ? (viewport.scrollLeft + viewport.clientWidth / 2 - full.offsetLeft) /
        oldWidth
      : 0.5;
    const centerY = oldHeight
      ? (viewport.scrollTop + viewport.clientHeight / 2 - full.offsetTop) /
        oldHeight
      : 0.5;
    const fit = Math.min(
      viewport.clientWidth / image.naturalWidth,
      viewport.clientHeight / image.naturalHeight,
      1,
    );
    const width = Math.max(
      1,
      Math.floor(image.naturalWidth * fit * levels[level]),
    );
    const height = Math.max(
      1,
      Math.floor(image.naturalHeight * fit * levels[level]),
    );
    full.style.width = `${width}px`;
    full.style.height = `${height}px`;
    full.style.marginLeft = `${Math.max(0, (viewport.clientWidth - width) / 2)}px`;
    full.style.marginTop = `${Math.max(0, (viewport.clientHeight - height) / 2)}px`;
    zoomOut.disabled = level === 0;
    zoomIn.disabled = level === levels.length - 1;
    reset.textContent = level === 0 ? "Pas layar" : `${levels[level] * 100}%`;
    if (preserveCenter) {
      viewport.scrollLeft =
        full.offsetLeft + width * centerX - viewport.clientWidth / 2;
      viewport.scrollTop =
        full.offsetTop + height * centerY - viewport.clientHeight / 2;
    } else {
      viewport.scrollTo(0, 0);
    }
  }

  function openDialog(event) {
    if (!image.naturalWidth) return;
    if (typeof dialog.showModal !== "function") {
      if (event.currentTarget === expand)
        window.open(openLink.href, "_blank", "noopener");
      return;
    }
    event.preventDefault();
    trigger = event.currentTarget;
    level = 0;
    full.src = image.currentSrc || image.src;
    dialog.showModal();
    document.body.classList.add("infographic-locked");
    requestAnimationFrame(() => resizeImage());
  }

  image.addEventListener("load", syncImage);
  image.addEventListener("error", syncImage);
  if (image.complete) syncImage();
  openLink.addEventListener("click", openDialog);
  expand.addEventListener("click", openDialog);
  document
    .getElementById("infographicClose")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.classList.remove("infographic-locked");
    if (trigger) trigger.focus({ preventScroll: true });
  });
  zoomIn.addEventListener("click", () => {
    level = Math.min(level + 1, levels.length - 1);
    resizeImage(true);
  });
  zoomOut.addEventListener("click", () => {
    level = Math.max(level - 1, 0);
    resizeImage(true);
  });
  reset.addEventListener("click", () => {
    level = 0;
    resizeImage();
  });
  window.addEventListener("resize", () => resizeImage(true));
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

  initInfographic();

  initScrollReveal();

  document.getElementById("year").textContent = new Date().getFullYear();
});
