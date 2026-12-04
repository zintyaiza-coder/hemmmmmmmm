/* ==========================================================================
   DATA PERSONALISASI 3 SAHABAT
   - Teman 1 (mboto)  -> Dindaaaa | Hijau Emerald, Sage & Mint + Sentuhan Biru
   - Teman 2 (dongko) -> Naiiii   | Biru Sapphire, Cobalt & Sky Starlight
   - Teman 3 (sumber) -> Ellll    | Perpaduan Biru & Hijau (Lagoon, Teal & Aqua)
   ========================================================================== */
const FRIENDS_DATA = {
  mboto: {
    name: "Dindaaaa",
    welcomeSub: "Sinyal Zamrud Terdeteksi",
    welcomeLine: "Ruang kosmik bernuansa hijau segar dengan percikan cahaya biru ini sudah disiapkan khusus buat kamu.",
    fairySpeech: "Hai Dindaaaa! Aku titipan cahaya dari semesta sebelah—katanya ada yang mau ngasih ini biar hari kamu makin segar dan senyum-senyum sendiri.",
    palette: {
      primary: "#34d399",
      secondary: "#38bdf8",
      light: "#a7f3d0",
      glow: "rgba(52, 211, 153, 0.45)",
      nebulaA: "rgba(16, 185, 129, 0.28)",
      nebulaB: "rgba(56, 189, 248, 0.22)",
      mistTint: [10, 42, 34],
      wrapBack: ["#1e5c4a", "#10382e", "#071c17"],
      wrapFL: ["#2b7862", "#071c17"],
      wrapFR: ["#16473a", "#071c17"],
      ribbon: ["#38bdf8", "#ffffff", "#34d399"],
      leaf: ["#6ee7b7", "#047857"],
      flowerA: ["#ffffff", "#a7f3d0", "#22c55e", "#047857"],
      flowerB: ["#ffffff", "#bae6fd", "#38bdf8", "#0369a1"],
      flowerC: ["#fffbeb", "#fef08a", "#10b981", "#047857"]
    },
    flowers: [
      { title: "Mawar Zamrud", whisper: "Biar energi heboh dan ketawa receh kamu selalu nular ke sekitar." },
      { title: "Peony Mint", whisper: "Kalau lagi capek mikir, ingat kamu selalu punya ruang tenang buat pulang." },
      { title: "Aster Langit Biru", whisper: "Sentuhan biru kecil di tengah hijau—biar langkahmu tetap adem dan jernih." },
      { title: "Lily Sage", whisper: "Terima kasih sudah jadi teman yang selalu bikin suasana nggak pernah garing." },
      { title: "Kuncup Aurora", whisper: "Semoga hal-hal baik tumbuh pelan tapi pasti di setiap rencanamu." }
    ],
    letterChapters: [
      {
        tag: "Bab I • Pembuka",
        heading: "Halo Dindaaaa!",
        paragraphs: [
          "Kalau kamu berhasil masuk sampai sini, berarti kode rahasianya masih aman di ingatan kamu (kirain bakal lupa terus nanya dua kali).",
          "Langit malam ini sengaja diracik pakai warna <span class='star-word' data-note='Warna favoritmu yang selalu hidup dan segar!'>hijau zamrud</span> dengan sedikit kilau biru, persis kayak energi kamu."
        ]
      },
      {
        tag: "Bab II • Tentang Kamu",
        heading: "Sumber Ketawa & Ketenangan",
        paragraphs: [
          "Ada orang yang kalau ngobrol cuma bikin rame, ada juga yang cuma bikin tenang—nah, kamu paket komplit yang bisa bikin ngakak dulu baru mikir jernih.",
          "Makasih ya udah sering jadi <span class='star-word' data-note='Selalu ada aja ceritanya setiap ketemu!'>penyelamat suasana</span> di hari-hari yang rasanya terlalu serius."
        ]
      },
      {
        tag: "Bab III • Harapan Kosmik",
        heading: "Untuk Hari-Harimu ke Depan",
        paragraphs: [
          "Semoga di balik semua candaan dan kesibukan kamu, semesta selalu kasih ruang yang teduh buat kamu istirahat dan ngerasa cukup.",
          "Tetap jadi <span class='star-word' data-note='Jangan pernah berubah jadi kaku ya!'>Dindaaaa</span> yang apa adanya—hangat, spontan, dan selalu tulus."
        ]
      }
    ]
  },

  dongko: {
    name: "Naiiii",
    welcomeSub: "Sinyal Bintang Biru Terdeteksi",
    welcomeLine: "Langit malam sapphire yang tenang dan jernih ini disimpan khusus untuk menyambut kehadiranmu.",
    fairySpeech: "Halo Naiiii... Cahaya biru di langit ini sudah menunggumu sejak tadi. Ini persembahan kecil yang teduh, khusus untukmu.",
    palette: {
      primary: "#38bdf8",
      secondary: "#818cf8",
      light: "#bae6fd",
      glow: "rgba(56, 189, 248, 0.45)",
      nebulaA: "rgba(37, 99, 235, 0.28)",
      nebulaB: "rgba(129, 140, 248, 0.24)",
      mistTint: [10, 26, 56],
      wrapBack: ["#1e4680", "#10284d", "#071329"],
      wrapFL: ["#2b5da6", "#071329"],
      wrapFR: ["#153361", "#071329"],
      ribbon: ["#818cf8", "#ffffff", "#38bdf8"],
      leaf: ["#7dd3fc", "#1d4ed8"],
      flowerA: ["#ffffff", "#bae6fd", "#38bdf8", "#0369a1"],
      flowerB: ["#ffffff", "#c7d2fe", "#6366f1", "#3730a3"],
      flowerC: ["#f0f9ff", "#e0f2fe", "#0ea5e9", "#075985"]
    },
    flowers: [
      { title: "Mawar Sapphire", whisper: "Untuk keteduhan yang selalu kamu bawa setiap kali obrolan mulai dalam." },
      { title: "Hydrangea Langit", whisper: "Terima kasih sudah jadi pendengar yang jernih dan nggak pernah menghakimi." },
      { title: "Iris Cobalt", whisper: "Kehadiranmu sering kali jadi penenang di tengah riuhnya hari." },
      { title: "Delphinium Bintang", whisper: "Semoga langkahmu selalu lapang seperti langit malam yang bersih." },
      { title: "Kuncup Cahaya", whisper: "Kamu selalu dihargai lebih dari yang sering kamu kira." }
    ],
    letterChapters: [
      {
        tag: "Bab I • Pembuka",
        heading: "Untuk Naiiii,",
        paragraphs: [
          "Selamat datang di ruang kecil berwarna <span class='star-word' data-note='Tenang, dalam, dan selalu meneduhkan.'>biru bintang</span> ini. Tidak ada kebisingan di sini—hanya langit malam yang tenang.",
          "Buket ini dirangkai pelan-pelan sebagai bentuk terima kasih atas kehadiranmu yang selalu terasa pas."
        ]
      },
      {
        tag: "Bab II • Apresiasi",
        heading: "Obrolan yang Selalu Nyambung",
        paragraphs: [
          "Tidak semua orang bisa diajak bicara dari hal paling sepele sampai hal paling dalam tanpa terasa canggung, tapi sama kamu semuanya mengalir begitu saja.",
          "Terima kasih sudah jadi <span class='star-word' data-note='Selalu hadir dengan ketulusan yang tenang.'>ruang teduh</span> yang bikin orang di sekitarmu merasa dimengerti."
        ]
      },
      {
        tag: "Bab III • Doa Baik",
        heading: "Teruslah Bersinar Tenang",
        paragraphs: [
          "Semoga hal-hal yang sedang kamu usahakan diam-diam menemukan jalan pulangnya dengan cara yang paling indah.",
          "Kapan pun dunia terasa terlalu cepat, ingat kamu selalu punya <span class='star-word' data-note='Satu bintang baru akan dilepas ke langit untukmu!'>bintang di langit ini</span> yang ikut mendoakanmu."
        ]
      }
    ]
  },

  sumber: {
    name: "Ellll",
    welcomeSub: "Sinyal Nebula Teal Terdeteksi",
    welcomeLine: "Perpaduan cahaya biru laut dan hijau toska yang luas ini dirangkai khusus buat menemani langkahmu.",
    fairySpeech: "Hai Ellll! Peri cahaya datang membawa perpaduan biru dan hijau dari ujung nebula—hangat, ceria, sekaligus tenang buat kamu!",
    palette: {
      primary: "#2dd4bf",
      secondary: "#38bdf8",
      light: "#99f6e4",
      glow: "rgba(45, 212, 191, 0.48)",
      nebulaA: "rgba(20, 184, 166, 0.28)",
      nebulaB: "rgba(14, 165, 233, 0.28)",
      mistTint: [9, 36, 48],
      wrapBack: ["#1d5b6c", "#0f3742", "#071b24"],
      wrapFL: ["#27778c", "#071b24"],
      wrapFR: ["#144654", "#071b24"],
      ribbon: ["#38bdf8", "#ffffff", "#2dd4bf"],
      leaf: ["#5eead4", "#0f766e"],
      flowerA: ["#ffffff", "#99f6e4", "#14b8a6", "#0f766e"],
      flowerB: ["#ffffff", "#bae6fd", "#38bdf8", "#0369a1"],
      flowerC: ["#f0fdfa", "#a7f3d0", "#2dd4bf", "#0284c7"]
    },
    flowers: [
      { title: "Mawar Lagoon", whisper: "Perpaduan ceria dan tenang—persis seperti warna favoritmu." },
      { title: "Peony Aqua", whisper: "Biar hari-harimu selalu punya alasan buat senyum kecil sekaligus merasa damai." },
      { title: "Lily Toska", whisper: "Terima kasih sudah jadi teman yang asyik diajak bercanda sekaligus bisa diandalkan." },
      { title: "Lotus Samudra", whisper: "Luas, adem, dan selalu punya cara unik buat bikin suasana jadi hidup." },
      { title: "Kuncup Nebula", whisper: "Semoga semua mimpi baikmu berlayar mulus tanpa badai berarti." }
    ],
    letterChapters: [
      {
        tag: "Bab I • Pembuka",
        heading: "Hai Ellll!",
        paragraphs: [
          "Akhirnya sampai juga di ruang rahasia bernuansa <span class='star-word' data-note='Perpaduan biru laut dan hijau toska khusus buatmu!'>biru dan hijau</span> ini.",
          "Warna ini dipilih karena dua sisi dalam dirimu: bisa seru dan bikin ketawa lepas, tapi juga punya keteduhan yang bikin nyaman."
        ]
      },
      {
        tag: "Bab II • Tentang Kamu",
        heading: "Ceria Sekaligus Menenangkan",
        paragraphs: [
          "Berteman sama kamu itu rasanya kayak jalan sore di pinggir laut—anginnya segar, obrolannya ringan, tapi pulangnya hati terasa penuh.",
          "Makasih ya sudah sering jadi <span class='star-word' data-note='Selalu punya frekuensi yang pas!'>partner cerita</span> yang nggak pernah gagal bikin hari biasa terasa spesial."
        ]
      },
      {
        tag: "Bab III • Harapan",
        heading: "Untuk Setiap Langkahmu",
        paragraphs: [
          "Semoga semesta selalu menjaga tawa ceriamu sekaligus memberi ketenangan di setiap keputusan besar yang kamu ambil.",
          "Jangan lupa istirahat di sela kesibukanmu ya, <span class='star-word' data-note='Sahabat yang selalu berharga!'>Ellll</span>."
        ]
      }
    ]
  }
};

/* ==========================================================================
   STATE GLOBAL APLIKASI & MUSIK ENDING (lagu1.mp3)
   ========================================================================== */
let currentFriend = null;
let currentChapterIndex = 0;
let sealBroken = false;
let mistCleared = false;
let extraWishStars = [];
let endingAudioStarted = false;

const endingAudio = document.getElementById("ending-audio");
const audioToggleBtn = document.getElementById("audio-toggle-btn");
const audioIcon = document.getElementById("audio-icon");
const audioLabel = document.getElementById("audio-label");

function triggerEndingMusicOnce() {
  if (endingAudioStarted || !endingAudio) return;
  endingAudioStarted = true;
  endingAudio.volume = 0;

  audioToggleBtn.classList.add("visible");
  endingAudio.play().then(() => {
    let vol = 0;
    const fadeTimer = setInterval(() => {
      vol = Math.min(0.75, vol + 0.05);
      endingAudio.volume = vol;
      if (vol >= 0.75) clearInterval(fadeTimer);
    }, 120);
  }).catch(() => {
    audioToggleBtn.classList.add("muted");
    audioIcon.textContent = "▶";
    audioLabel.textContent = "Putar Musik";
  });
}

audioToggleBtn.addEventListener("click", () => {
  if (!endingAudio) return;
  if (endingAudio.paused) {
    endingAudio.play().then(() => {
      endingAudio.volume = 0.75;
      audioToggleBtn.classList.remove("muted");
      audioIcon.textContent = "♪";
      audioLabel.textContent = "Suara Aktif";
    }).catch(() => {});
  } else {
    endingAudio.pause();
    audioToggleBtn.classList.add("muted");
    audioIcon.textContent = "🔇";
    audioLabel.textContent = "Dijeda";
  }
});

/* ==========================================================================
   1. MESIN LATAR KOSMIK INTERAKTIF (NEBULA + PARALLAX + BINTANG JATUH)
   ========================================================================== */
const cosmosCanvas = document.getElementById("cosmos-canvas");
const cosmosCtx = cosmosCanvas.getContext("2d");

let cw = 0;
let ch = 0;
let pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
let stars = [];
let shootingStars = [];
let keystrokeSparks = [];
let nebulaAngle = 0;

function resizeCosmos() {
  cw = cosmosCanvas.width = window.innerWidth;
  ch = cosmosCanvas.height = window.innerHeight;
  initStars();
}

function initStars() {
  const count = Math.min(250, Math.floor((cw * ch) / 5800));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    r: Math.random() * 1.9 + 0.45,
    depth: Math.random() * 0.9 + 0.15,
    twinkleSpeed: Math.random() * 0.032 + 0.01,
    phase: Math.random() * Math.PI * 2
  }));
}

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * cw * 0.85,
    y: Math.random() * ch * 0.35,
    vx: 7.5 + Math.random() * 5,
    vy: 3.8 + Math.random() * 2.5,
    len: 80 + Math.random() * 65,
    life: 1
  });
}

function spawnKeystrokeSpark() {
  const cx = cw / 2;
  const cy = ch / 2;
  const angle = Math.random() * Math.PI * 2;
  const radius = 85 + Math.random() * 55;
  keystrokeSparks.push({
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
    vx: Math.cos(angle) * (1.3 + Math.random() * 1.8),
    vy: Math.sin(angle) * (1.3 + Math.random() * 1.8),
    r: 2.1 + Math.random() * 2.2,
    life: 1
  });
}

function renderCosmos() {
  cosmosCtx.clearRect(0, 0, cw, ch);

  pointer.x += (pointer.targetX - pointer.x) * 0.05;
  pointer.y += (pointer.targetY - pointer.y) * 0.05;
  nebulaAngle += 0.0025;

  const primaryColor = currentFriend ? currentFriend.palette.primary : "#2dd4bf";
  const lightColor = currentFriend ? currentFriend.palette.light : "#99f6e4";
  const nebA = currentFriend ? currentFriend.palette.nebulaA : "rgba(20, 184, 166, 0.24)";
  const nebB = currentFriend ? currentFriend.palette.nebulaB : "rgba(56, 189, 248, 0.22)";

  const nx1 = cw * 0.26 + Math.cos(nebulaAngle) * 55 + pointer.x * 24;
  const ny1 = ch * 0.3 + Math.sin(nebulaAngle) * 42 + pointer.y * 24;
  const g1 = cosmosCtx.createRadialGradient(nx1, ny1, 20, nx1, ny1, Math.max(cw, ch) * 0.48);
  g1.addColorStop(0, nebA);
  g1.addColorStop(1, "transparent");
  cosmosCtx.fillStyle = g1;
  cosmosCtx.fillRect(0, 0, cw, ch);

  const nx2 = cw * 0.75 + Math.sin(nebulaAngle * 0.85) * 55 - pointer.x * 24;
  const ny2 = ch * 0.68 + Math.cos(nebulaAngle * 0.85) * 45 - pointer.y * 24;
  const g2 = cosmosCtx.createRadialGradient(nx2, ny2, 20, nx2, ny2, Math.max(cw, ch) * 0.45);
  g2.addColorStop(0, nebB);
  g2.addColorStop(1, "transparent");
  cosmosCtx.fillStyle = g2;
  cosmosCtx.fillRect(0, 0, cw, ch);

  for (const s of stars) {
    s.phase += s.twinkleSpeed;
    const alpha = 0.3 + Math.sin(s.phase) * 0.35 + s.depth * 0.3;
    const px = (s.x + pointer.x * 32 * s.depth + cw) % cw;
    const py = (s.y + pointer.y * 32 * s.depth + ch) % ch;

    cosmosCtx.beginPath();
    cosmosCtx.arc(px, py, s.r, 0, Math.PI * 2);
    cosmosCtx.fillStyle = s.depth > 0.72 ? lightColor : `rgba(248, 250, 252, ${Math.max(0.18, alpha)})`;
    cosmosCtx.fill();
  }

  for (const ws of extraWishStars) {
    ws.phase += 0.04;
    const pulse = 1 + Math.sin(ws.phase) * 0.28;
    const grad = cosmosCtx.createRadialGradient(ws.x, ws.y, 0, ws.x, ws.y, 20 * pulse);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.35, lightColor);
    grad.addColorStop(1, "transparent");
    cosmosCtx.fillStyle = grad;
    cosmosCtx.beginPath();
    cosmosCtx.arc(ws.x, ws.y, 20 * pulse, 0, Math.PI * 2);
    cosmosCtx.fill();
  }

  for (let i = keystrokeSparks.length - 1; i >= 0; i--) {
    const sp = keystrokeSparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.life -= 0.022;
    if (sp.life <= 0) {
      keystrokeSparks.splice(i, 1);
      continue;
    }
    cosmosCtx.beginPath();
    cosmosCtx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
    cosmosCtx.fillStyle = primaryColor;
    cosmosCtx.globalAlpha = sp.life;
    cosmosCtx.fill();
    cosmosCtx.globalAlpha = 1;
  }

  if (Math.random() < 0.01 && shootingStars.length < 2) {
    spawnShootingStar();
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    st.x += st.vx;
    st.y += st.vy;
    st.life -= 0.016;
    if (st.life <= 0) {
      shootingStars.splice(i, 1);
      continue;
    }
    const grad = cosmosCtx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.5);
    grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
    grad.addColorStop(1, "transparent");
    cosmosCtx.strokeStyle = grad;
    cosmosCtx.lineWidth = 1.8;
    cosmosCtx.beginPath();
    cosmosCtx.moveTo(st.x, st.y);
    cosmosCtx.lineTo(st.x - st.len, st.y - st.len * 0.5);
    cosmosCtx.stroke();
  }

  requestAnimationFrame(renderCosmos);
}

window.addEventListener("mousemove", (e) => {
  pointer.targetX = (e.clientX / cw - 0.5) * 2;
  pointer.targetY = (e.clientY / ch - 0.5) * 2;
});

window.addEventListener("touchmove", (e) => {
  if (e.touches[0]) {
    pointer.targetX = (e.touches[0].clientX / cw - 0.5) * 2;
    pointer.targetY = (e.touches[0].clientY / ch - 0.5) * 2;
  }
}, { passive: true });

window.addEventListener("resize", resizeCosmos);
resizeCosmos();
renderCosmos();

/* ==========================================================================
   2. TERAPKAN TEMA WARNA (CSS + GRADASI SVG LANGSUNG)
   ========================================================================== */
function setStopColor(id, color) {
  const el = document.getElementById(id);
  if (el) el.setAttribute("stop-color", color);
}

function applyFriendTheme(friend) {
  const root = document.documentElement;
  const p = friend.palette;

  root.style.setProperty("--theme-primary", p.primary);
  root.style.setProperty("--theme-secondary", p.secondary);
  root.style.setProperty("--theme-light", p.light);
  root.style.setProperty("--theme-glow", p.glow);

  setStopColor("stop-wrap-back-0", p.wrapBack[0]);
  setStopColor("stop-wrap-back-1", p.wrapBack[1]);
  setStopColor("stop-wrap-back-2", p.wrapBack[2]);

  setStopColor("stop-wrap-fl-0", p.wrapFL[0]);
  setStopColor("stop-wrap-fl-1", p.wrapFL[1]);

  setStopColor("stop-wrap-fr-0", p.wrapFR[0]);
  setStopColor("stop-wrap-fr-1", p.wrapFR[1]);

  setStopColor("stop-rib-0", p.ribbon[0]);
  setStopColor("stop-rib-1", p.ribbon[1]);
  setStopColor("stop-rib-2", p.ribbon[2]);

  setStopColor("stop-leaf-0", p.leaf[0]);
  setStopColor("stop-leaf-1", p.leaf[1]);

  setStopColor("stop-fa-0", p.flowerA[0]);
  setStopColor("stop-fa-1", p.flowerA[1]);
  setStopColor("stop-fa-2", p.flowerA[2]);
  setStopColor("stop-fa-3", p.flowerA[3]);

  setStopColor("stop-fb-0", p.flowerB[0]);
  setStopColor("stop-fb-1", p.flowerB[1]);
  setStopColor("stop-fb-2", p.flowerB[2]);
  setStopColor("stop-fb-3", p.flowerB[3]);

  setStopColor("stop-fc-0", p.flowerC[0]);
  setStopColor("stop-fc-1", p.flowerC[1]);
  setStopColor("stop-fc-2", p.flowerC[2]);
  setStopColor("stop-fc-3", p.flowerC[3]);
}

function switchStage(fromId, toId) {
  const fromEl = document.getElementById(fromId);
  const toEl = document.getElementById(toId);
  if (fromEl) fromEl.classList.remove("active");
  if (toEl) {
    setTimeout(() => {
      toEl.classList.add("active");
    }, 200);
  }
}

/* ==========================================================================
   3. TAHAP 1: GERBANG KODE & TRANSISI PORTAL
   ========================================================================== */
const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("code-input");
const inputShell = document.getElementById("input-shell");
const gateFeedback = document.getElementById("gate-feedback");
const astrolabeWrap = document.getElementById("astrolabe-wrap");

let typingTimer = null;

codeInput.addEventListener("input", () => {
  astrolabeWrap.classList.add("typing");
  spawnKeystrokeSpark();
  gateFeedback.textContent = "";

  const val = codeInput.value.trim().toLowerCase();
  if (FRIENDS_DATA[val]) {
    applyFriendTheme(FRIENDS_DATA[val]);
  }

  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    astrolabeWrap.classList.remove("typing");
  }, 550);
});

codeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const normalized = codeInput.value.trim().toLowerCase();
  const matched = FRIENDS_DATA[normalized];

  if (!matched) {
    inputShell.classList.remove("shake");
    void inputShell.offsetWidth;
    inputShell.classList.add("shake");
    gateFeedback.textContent = "Kodenya belum pas nih, coba cek lagi hurufnya ya.";
    return;
  }

  currentFriend = matched;
  applyFriendTheme(matched);
  codeInput.blur();

  astrolabeWrap.classList.add("portal-burst");
  for (let i = 0; i < 34; i++) spawnKeystrokeSpark();

  document.getElementById("welcome-sub").textContent = matched.welcomeSub;
  document.getElementById("welcome-name").textContent = `Halo, ${matched.name}`;
  document.getElementById("welcome-line").textContent = matched.welcomeLine;

  switchStage("stage-gate", "stage-welcome");
});

document.getElementById("to-mist-btn").addEventListener("click", () => {
  initMistStage();
  switchStage("stage-welcome", "stage-mist");
});

/* ==========================================================================
   4. TAHAP 2: SAPUAN KABUT CAHAYA (COSMIC WIPE)
   ========================================================================== */
const mistCanvas = document.getElementById("mist-canvas");
const mistCtx = mistCanvas.getContext("2d");
const mistProgressFill = document.getElementById("mist-progress-fill");
const mistPercentText = document.getElementById("mist-percent");
const mistHud = document.getElementById("mist-hud");

let isWiping = false;
let lastWipePoint = null;
let mistCheckCounter = 0;

function initMistStage() {
  mistCleared = false;
  mistCanvas.classList.remove("fade-out");
  mistHud.style.opacity = "1";
  mistProgressFill.style.width = "0%";
  mistPercentText.textContent = "0% tersingkap";

  mistCanvas.width = window.innerWidth;
  mistCanvas.height = window.innerHeight;

  const [r, g, b] = currentFriend.palette.mistTint;
  const w = mistCanvas.width;
  const h = mistCanvas.height;

  mistCtx.globalCompositeOperation = "source-over";
  const baseGrad = mistCtx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
  baseGrad.addColorStop(0, `rgba(${r + 22}, ${g + 32}, ${b + 38}, 0.96)`);
  baseGrad.addColorStop(0.55, `rgba(${r + 8}, ${g + 14}, ${b + 20}, 0.98)`);
  baseGrad.addColorStop(1, "rgba(4, 7, 17, 0.99)");
  mistCtx.fillStyle = baseGrad;
  mistCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 18; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rad = 110 + Math.random() * 190;
    const cloud = mistCtx.createRadialGradient(cx, cy, 10, cx, cy, rad);
    cloud.addColorStop(0, `rgba(${r + 42}, ${g + 54}, ${b + 62}, 0.25)`);
    cloud.addColorStop(1, "transparent");
    mistCtx.fillStyle = cloud;
    mistCtx.beginPath();
    mistCtx.arc(cx, cy, rad, 0, Math.PI * 2);
    mistCtx.fill();
  }

  for (let i = 0; i < 100; i++) {
    mistCtx.beginPath();
    mistCtx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.9 + 0.5, 0, Math.PI * 2);
    mistCtx.fillStyle = "rgba(255, 255, 255, 0.4)";
    mistCtx.fill();
  }
}

function wipeAt(x, y) {
  if (mistCleared) return;

  mistCtx.save();
  mistCtx.globalCompositeOperation = "destination-out";

  const brushRadius = Math.min(78, Math.max(52, window.innerWidth * 0.11));
  const grad = mistCtx.createRadialGradient(x, y, brushRadius * 0.2, x, y, brushRadius);
  grad.addColorStop(0, "rgba(0, 0, 0, 1)");
  grad.addColorStop(0.65, "rgba(0, 0, 0, 0.78)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  mistCtx.fillStyle = grad;
  mistCtx.beginPath();
  mistCtx.arc(x, y, brushRadius, 0, Math.PI * 2);
  mistCtx.fill();

  if (lastWipePoint) {
    mistCtx.lineWidth = brushRadius * 1.5;
    mistCtx.lineCap = "round";
    mistCtx.strokeStyle = "rgba(0, 0, 0, 0.88)");
    mistCtx.beginPath();
    mistCtx.moveTo(lastWipePoint.x, lastWipePoint.y);
    mistCtx.lineTo(x, y);
    mistCtx.stroke();
  }
  mistCtx.restore();

  lastWipePoint = { x, y };

  for (let i = 0; i < 3; i++) {
    keystrokeSparks.push({
      x: x + (Math.random() - 0.5) * 28,
      y: y + (Math.random() - 0.5) * 28,
      vx: (cw / 2 - x) * 0.018 + (Math.random() - 0.5) * 1.6,
      vy: (ch / 2 - y) * 0.018 + (Math.random() - 0.5) * 1.6,
      r: 2.3,
      life: 1
    });
  }

  mistCheckCounter++;
  if (mistCheckCounter % 5 === 0) {
    evaluateMistProgress();
  }
}

function evaluateMistProgress() {
  if (mistCleared) return;
  const w = mistCanvas.width;
  const h = mistCanvas.height;
  const step = 28;
  const imgData = mistCtx.getImageData(0, 0, w, h).data;
  let total = 0;
  let cleared = 0;

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      total++;
      const alphaIdx = (y * w + x) * 4 + 3;
      if (imgData[alphaIdx] < 95) cleared++;
    }
  }

  const ratio = Math.min(100, Math.round((cleared / total) * 100));
  const visualPercent = Math.min(100, Math.round((ratio / 48) * 100));

  mistProgressFill.style.width = `${visualPercent}%`;
  mistPercentText.textContent = `${visualPercent}% tersingkap`;

  if (ratio >= 48) {
    mistCleared = true;
    mistPercentText.textContent = "100% tersingkap ✨";
    mistProgressFill.style.width = "100%";
    mistHud.style.opacity = "0";
    mistCanvas.classList.add("fade-out");

    setTimeout(() => {
      startGardenEntrance();
      switchStage("stage-mist", "stage-garden");
    }, 520);
  }
}

mistCanvas.addEventListener("pointerdown", (e) => {
  isWiping = true;
  lastWipePoint = { x: e.clientX, y: e.clientY };
  wipeAt(e.clientX, e.clientY);
});

mistCanvas.addEventListener("pointermove", (e) => {
  if (!isWiping) return;
  wipeAt(e.clientX, e.clientY);
});

window.addEventListener("pointerup", () => {
  isWiping = false;
  lastWipePoint = null;
});

/* ==========================================================================
   5. TAHAP 3 & 4: PERI CAHAYA, BUKET BOTANICAL BERDETAIL & BISIKAN BUNGA
   ========================================================================== */
const fairyActor = document.getElementById("fairy-actor");
const fairyDialog = document.getElementById("fairy-dialog");
const fairySpeech = document.getElementById("fairy-speech");
const bouquetContainer = document.getElementById("bouquet-container");
const gardenFooter = document.getElementById("garden-footer");
const foliageLayer = document.getElementById("foliage-layer");
const flowersLayer = document.getElementById("flowers-layer");
const stardustSprigs = document.getElementById("stardust-sprigs");
const flowerWhisper = document.getElementById("flower-whisper");
const whisperTitle = document.getElementById("whisper-title");
const whisperText = document.getElementById("whisper-text");

let whisperTimeout = null;

function createPetalPath(svgNS, d, fill, stroke, strokeWidth, transformStr) {
  const p = document.createElementNS(svgNS, "path");
  p.setAttribute("d", d);
  p.setAttribute("fill", fill);
  p.setAttribute("stroke", stroke);
  p.setAttribute("stroke-width", strokeWidth);
  if (transformStr) p.setAttribute("transform", transformStr);
  return p;
}

function buildLuxuryBouquet() {
  foliageLayer.innerHTML = "";
  flowersLayer.innerHTML = "";
  stardustSprigs.innerHTML = "";

  const svgNS = "http://www.w3.org/2000/svg";

  // Dedaunan & tangkai aksen di sekeliling buket
  const foliagePaths = [
    "M210 325 Q148 238 98 152",
    "M250 325 Q312 238 362 152",
    "M230 318 Q228 202 230 106",
    "M192 330 Q124 268 76 210",
    "M268 330 Q336 268 384 210"
  ];
  foliagePaths.forEach((d) => {
    const stem = document.createElementNS(svgNS, "path");
    stem.setAttribute("d", d);
    stem.setAttribute("fill", "none");
    stem.setAttribute("stroke", "url(#leafGrad)");
    stem.setAttribute("stroke-width", "3");
    stem.setAttribute("stroke-linecap", "round");
    foliageLayer.appendChild(stem);
  });

  const leaves = [
    [136, 222, -40, 20, 9.5], [116, 188, -52, 18, 8.5], [158, 198, 18, 16, 7.5], [128, 162, -16, 15, 7.5],
    [324, 222, 40, 20, 9.5], [344, 188, 52, 18, 8.5], [302, 198, -18, 16, 7.5], [332, 162, 16, 15, 7.5],
    [210, 138, -32, 16, 7.5], [250, 138, 32, 16, 7.5], [182, 268, -28, 18, 8.5], [278, 268, 28, 18, 8.5],
    [98, 232, -44, 16, 7.5], [362, 232, 44, 16, 7.5]
  ];
  leaves.forEach(([lx, ly, rot, rx, ry]) => {
    const el = document.createElementNS(svgNS, "ellipse");
    el.setAttribute("cx", lx);
    el.setAttribute("cy", ly);
    el.setAttribute("rx", rx);
    el.setAttribute("ry", ry);
    el.setAttribute("transform", `rotate(${rot} ${lx} ${ly})`);
    el.setAttribute("fill", "url(#leafGrad)");
    el.setAttribute("stroke", "rgba(255,255,255,0.32)");
    el.setAttribute("stroke-width", "0.8");
    foliageLayer.appendChild(el);
  });

  // 7 bunga dengan variasi bentuk kelopak bertingkat (peony berlapis & mawar berlekuk)
  const layout = [
    { cx: 230, cy: 196, scale: 1.25, grad: "url(#petalMainGrad)", petals: 10, idx: 0, styleType: "peony" },
    { cx: 168, cy: 226, scale: 1.08, grad: "url(#petalSecGrad)", petals: 9, idx: 1, styleType: "rose" },
    { cx: 292, cy: 226, scale: 1.08, grad: "url(#petalMainGrad)", petals: 9, idx: 2, styleType: "rose" },
    { cx: 196, cy: 140, scale: 0.95, grad: "url(#petalSecGrad)", petals: 8, idx: 3, styleType: "peony" },
    { cx: 266, cy: 142, scale: 0.95, grad: "url(#petalAccentGrad)", petals: 8, idx: 4, styleType: "peony" },
    { cx: 150, cy: 280, scale: 0.9, grad: "url(#petalAccentGrad)", petals: 8, idx: 1, styleType: "rose" },
    { cx: 310, cy: 280, scale: 0.9, grad: "url(#petalSecGrad)", petals: 8, idx: 2, styleType: "rose" }
  ];

  layout.forEach((item, orderIdx) => {
    const outerGroup = document.createElementNS(svgNS, "g");
    outerGroup.setAttribute("class", "flower-node");
    outerGroup.setAttribute("transform", `translate(${item.cx}, ${item.cy}) scale(${item.scale})`);
    outerGroup.style.transitionDelay = `${orderIdx * 110}ms`;

    const innerScale = document.createElementNS(svgNS, "g");
    innerScale.setAttribute("class", "flower-inner-scale");

    // Aura halus di balik tiap kuntum
    const halo = document.createElementNS(svgNS, "circle");
    halo.setAttribute("r", "34");
    halo.setAttribute("fill", "rgba(255, 255, 255, 0.14)");
    innerScale.appendChild(halo);

    // Lapisan 1: Kelopak Luar
    const pCount = item.petals;
    for (let i = 0; i < pCount; i++) {
      const angle = (360 / pCount) * i;
      const d =
        item.styleType === "rose"
          ? "M0 0 C-22 -14, -26 -42, 0 -55 C26 -42, 22 -14, 0 0 Z"
          : "M0 0 C-24 -18, -22 -48, 0 -53 C22 -48, 24 -18, 0 0 Z";
      innerScale.appendChild(
        createPetalPath(svgNS, d, item.grad, "rgba(255,255,255,0.72)", "1.05", `rotate(${angle})`)
      );
    }

    // Lapisan 2: Kelopak Tengah
    const midCount = pCount - 2;
    for (let i = 0; i < midCount; i++) {
      const angle = (360 / midCount) * i + 22;
      innerScale.appendChild(
        createPetalPath(
          svgNS,
          "M0 0 C-16 -12, -18 -32, 0 -39 C18 -32, 16 -12, 0 0 Z",
          item.grad,
          "rgba(255,255,255,0.85)",
          "0.95",
          `rotate(${angle})`
        )
      );
    }

    // Lapisan 3: Kelopak Dalam Melingkar
    const innerCount = 5;
    for (let i = 0; i < innerCount; i++) {
      const angle = (360 / innerCount) * i + 12;
      innerScale.appendChild(
        createPetalPath(
          svgNS,
          "M0 0 C-10 -8, -11 -20, 0 -24 C11 -20, 10 -8, 0 0 Z",
          "rgba(255, 255, 255, 0.72)",
          "rgba(255,255,255,0.9)",
          "0.8",
          `rotate(${angle})`
        )
      );
    }

    // Mahkota Tengah & Serbuk Sari Berkilau
    const coreCenter = document.createElementNS(svgNS, "circle");
    coreCenter.setAttribute("r", "6.2");
    coreCenter.setAttribute("fill", "#ffffff");
    innerScale.appendChild(coreCenter);

    for (let d = 0; d < 8; d++) {
      const a = (Math.PI * 2 * d) / 8;
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", Math.cos(a) * 10.5);
      dot.setAttribute("cy", Math.sin(a) * 10.5);
      dot.setAttribute("r", "1.7");
      dot.setAttribute("fill", "#fef08a");
      innerScale.appendChild(dot);
    }

    outerGroup.appendChild(innerScale);

    outerGroup.addEventListener("click", (ev) => {
      ev.stopPropagation();
      outerGroup.classList.remove("tapped");
      void outerGroup.offsetWidth;
      outerGroup.classList.add("tapped");

      const info = currentFriend.flowers[item.idx % currentFriend.flowers.length];
      whisperTitle.textContent = `✦ ${info.title}`;
      whisperText.textContent = info.whisper;
      flowerWhisper.classList.add("show");

      const rect = bouquetContainer.getBoundingClientRect();
      const burstX = ev.clientX || rect.left + rect.width / 2;
      const burstY = ev.clientY || rect.top + rect.height / 2;
      spawnGardenBurst(burstX, burstY, 22);

      clearTimeout(whisperTimeout);
      whisperTimeout = setTimeout(() => {
        flowerWhisper.classList.remove("show");
      }, 4200);
    });

    flowersLayer.appendChild(outerGroup);
  });

  // Taburan Baby's Breath & Kilau Bintang di Sela Buket
  const babyCoords = [
    [134, 198], [186, 174], [232, 128], [278, 174], [326, 202],
    [130, 248], [228, 252], [328, 248], [188, 296], [274, 296],
    [230, 158], [154, 158], [308, 158]
  ];
  babyCoords.forEach(([bx, by]) => {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", bx);
    c.setAttribute("cy", by);
    c.setAttribute("r", "3.6");
    c.setAttribute("fill", "#ffffff");
    c.setAttribute("opacity", "0.95");
    stardustSprigs.appendChild(c);
  });
}

function startGardenEntrance() {
  buildLuxuryBouquet();
  initGardenFx();
  triggerEndingMusicOnce();

  fairyActor.classList.remove("arriving", "resting");
  bouquetContainer.classList.remove("bloomed");
  fairyDialog.classList.remove("visible");
  gardenFooter.classList.remove("visible");

  setTimeout(() => {
    fairyActor.classList.add("arriving");
    fairySpeech.textContent = currentFriend.fairySpeech;
    fairyDialog.classList.add("visible");
  }, 300);

  setTimeout(() => {
    bouquetContainer.classList.add("bloomed");
    fairyActor.classList.remove("arriving");
    fairyActor.classList.add("resting");
    spawnGardenBurst(window.innerWidth / 2, window.innerHeight / 2, 36);
  }, 2100);

  setTimeout(() => {
    gardenFooter.classList.add("visible");
  }, 3000);
}

/* Kanvas Partikel Magis & Kilau Bintang di Sekitar Buket */
const gardenFxCanvas = document.getElementById("garden-fx-canvas");
const gfxCtx = gardenFxCanvas.getContext("2d");
let gardenParticles = [];
let gardenFxRunning = false;

function initGardenFx() {
  const rect = gardenFxCanvas.parentElement.getBoundingClientRect();
  gardenFxCanvas.width = rect.width;
  gardenFxCanvas.height = rect.height;

  gardenParticles = Array.from({ length: 42 }, () => ({
    x: Math.random() * gardenFxCanvas.width,
    y: Math.random() * gardenFxCanvas.height,
    vx: (Math.random() - 0.5) * 0.65,
    vy: -0.35 - Math.random() * 0.55,
    r: 1.8 + Math.random() * 2.6,
    alpha: Math.random() * 0.75 + 0.25,
    twinkle: Math.random() * Math.PI * 2,
    burst: false
  }));

  if (!gardenFxRunning) {
    gardenFxRunning = true;
    renderGardenFx();
  }
}

function spawnGardenBurst(clientX, clientY, count) {
  const rect = gardenFxCanvas.getBoundingClientRect();
  const lx = clientX - rect.left;
  const ly = clientY - rect.top;

  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 1.2 + Math.random() * 3.2;
    gardenParticles.push({
      x: lx,
      y: ly,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      r: 2.3 + Math.random() * 2.7,
      alpha: 1,
      twinkle: Math.random() * Math.PI * 2,
      burst: true
    });
  }
}

function renderGardenFx() {
  if (!gardenFxRunning) return;
  const w = gardenFxCanvas.width;
  const h = gardenFxCanvas.height;
  gfxCtx.clearRect(0, 0, w, h);

  const lightColor = currentFriend ? currentFriend.palette.light : "#99f6e4";
  const primaryColor = currentFriend ? currentFriend.palette.primary : "#2dd4bf";

  for (let i = gardenParticles.length - 1; i >= 0; i--) {
    const p = gardenParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.twinkle += 0.06;

    if (p.burst) {
      p.alpha -= 0.022;
      if (p.alpha <= 0) {
        gardenParticles.splice(i, 1);
        continue;
      }
    } else {
      if (p.y < -10) p.y = h + 10;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
    }

    const glowFactor = 0.75 + Math.sin(p.twinkle) * 0.25;
    gfxCtx.save();
    gfxCtx.globalAlpha = Math.max(0, p.alpha * glowFactor);
    gfxCtx.fillStyle = i % 3 === 0 ? primaryColor : lightColor;
    gfxCtx.shadowColor = lightColor;
    gfxCtx.shadowBlur = 10;
    gfxCtx.beginPath();
    gfxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    gfxCtx.fill();
    gfxCtx.restore();
  }

  requestAnimationFrame(renderGardenFx);
}

/* ==========================================================================
   6. SURAT KONSTELASI INTERAKTIF (SEGEL BINTANG + PER BAIT + LEPAS BINTANG)
   ========================================================================== */
const letterOverlay = document.getElementById("letter-overlay");
const sealStage = document.getElementById("seal-stage");
const starScrollCard = document.getElementById("star-scroll-card");
const scrollDots = document.getElementById("scroll-dots");
const scrollArt = document.getElementById("scroll-constellation-art");
const scrollTag = document.getElementById("scroll-tag");
const scrollHeading = document.getElementById("scroll-heading");
const scrollParagraphs = document.getElementById("scroll-paragraphs");
const starwordToast = document.getElementById("starword-toast");
const prevChapterBtn = document.getElementById("prev-chapter-btn");
const nextChapterBtn = document.getElementById("next-chapter-btn");

const CONSTELLATION_SVGS = [
  `<svg width="140" height="46" viewBox="0 0 140 46"><polyline points="18,32 48,14 82,26 120,10" fill="none" stroke="var(--theme-light)" stroke-width="1.3" stroke-dasharray="3 3"/><circle cx="18" cy="32" r="3" fill="#fff"/><circle cx="48" cy="14" r="3.5" fill="var(--theme-light)"/><circle cx="82" cy="26" r="3" fill="#fff"/><circle cx="120" cy="10" r="4" fill="var(--theme-secondary)"/></svg>`,
  `<svg width="140" height="46" viewBox="0 0 140 46"><polygon points="70,6 92,24 70,40 48,24" fill="none" stroke="var(--theme-light)" stroke-width="1.3"/><circle cx="70" cy="6" r="3.5" fill="#fff"/><circle cx="92" cy="24" r="3" fill="var(--theme-secondary)"/><circle cx="70" cy="40" r="3.5" fill="#fff"/><circle cx="48" cy="24" r="3" fill="var(--theme-light)"/></svg>`,
  `<svg width="140" height="46" viewBox="0 0 140 46"><path d="M24,34 Q70,4 116,34" fill="none" stroke="var(--theme-light)" stroke-width="1.3" stroke-dasharray="2 3"/><circle cx="24" cy="34" r="3" fill="#fff"/><circle cx="70" cy="14" r="4.5" fill="var(--theme-light)"/><circle cx="116" cy="34" r="3" fill="#fff"/></svg>`
];

document.getElementById("open-letter-btn").addEventListener("click", () => {
  triggerEndingMusicOnce();
  letterOverlay.classList.add("open");
  letterOverlay.setAttribute("aria-hidden", "false");

  if (!sealBroken) {
    sealStage.classList.remove("hidden");
    starScrollCard.classList.remove("visible");
  } else {
    renderChapter(currentChapterIndex);
  }
});

document.getElementById("break-seal-btn").addEventListener("click", () => {
  sealBroken = true;
  currentChapterIndex = 0;
  for (let i = 0; i < 24; i++) spawnKeystrokeSpark();

  sealStage.classList.add("hidden");
  starScrollCard.classList.add("visible");
  renderChapter(0);
});

document.getElementById("close-letter-btn").addEventListener("click", closeLetterModal);

function closeLetterModal() {
  letterOverlay.classList.remove("open");
  letterOverlay.setAttribute("aria-hidden", "true");
}

function renderChapter(idx) {
  const chapters = currentFriend.letterChapters;
  const chData = chapters[idx];

  scrollDots.innerHTML = chapters
    .map((_, i) => `<span class="chapter-dot ${i === idx ? "active" : ""}"></span>`)
    .join("");

  scrollArt.innerHTML = CONSTELLATION_SVGS[idx % CONSTELLATION_SVGS.length];
  scrollTag.textContent = chData.tag;
  scrollHeading.textContent = chData.heading;

  scrollParagraphs.style.animation = "none";
  void scrollParagraphs.offsetWidth;
  scrollParagraphs.style.animation = "";

  scrollParagraphs.innerHTML = chData.paragraphs.map((p) => `<p>${p}</p>`).join("");
  starwordToast.textContent = "";
  starwordToast.classList.remove("show");

  scrollParagraphs.querySelectorAll(".star-word").forEach((wordEl) => {
    wordEl.addEventListener("click", () => {
      const note = wordEl.getAttribute("data-note");
      starwordToast.textContent = `✦ ${note}`;
      starwordToast.classList.add("show");
      spawnKeystrokeSpark();
    });
  });

  prevChapterBtn.disabled = idx === 0;
  if (idx === chapters.length - 1) {
    nextChapterBtn.textContent = "Lepas Bintang ke Langit ✦";
  } else {
    nextChapterBtn.textContent = "Lanjut ✨";
  }
}

prevChapterBtn.addEventListener("click", () => {
  if (currentChapterIndex > 0) {
    currentChapterIndex--;
    renderChapter(currentChapterIndex);
  }
});

nextChapterBtn.addEventListener("click", () => {
  const chapters = currentFriend.letterChapters;
  if (currentChapterIndex < chapters.length - 1) {
    currentChapterIndex++;
    renderChapter(currentChapterIndex);
  } else {
    extraWishStars.push({
      x: cw * (0.2 + Math.random() * 0.6),
      y: ch * (0.12 + Math.random() * 0.25),
      phase: 0
    });
    closeLetterModal();
    whisperTitle.textContent = `✦ Bintang ${currentFriend.name} Bersinar`;
    whisperText.textContent = "Satu bintang baru telah dilepaskan dan ikut menjaga langit kosmik ini.";
    flowerWhisper.classList.add("show");
    spawnGardenBurst(window.innerWidth / 2, window.innerHeight * 0.28, 30);

    clearTimeout(whisperTimeout);
    whisperTimeout = setTimeout(() => {
      flowerWhisper.classList.remove("show");
    }, 4500);
  }
});
