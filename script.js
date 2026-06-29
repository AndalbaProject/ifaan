/* ============================================================
   for you ♡ • interaksi
   Atur semua isi di CONFIG ini lalu simpan.
   ============================================================ */
const CONFIG = {
  age: 19,
  // password = tanggal lahir, 6 digit (mis. 27 Januari 2007 -> "270107")
  password: "120707",

  // playlist
  playlistName: "for u",
  playlistBy: "Lovee",
  songs: [
    { song: "About You", artist: "The 1975", src: "lagu2.mp3", time: "05:26" },
    { song: "XXL", artist: "LANY", src: "lagu1.mp3", time: "03:41" },
    { song: "It's You", artist: "Sezairi", src: "lagu3.mp3", time: "03:21" },
  ],

  // surat (akan diketik perlahan)
  letter:
    `i love you, happy birthday yaa ifaan,
Hari ini bukan cuma hari biasa — hari ini spesial bgt karena kamu lahir ke dunia. Aku bersyukur banget bisa ketemu dan bareng kamu. Semoga semua hal baik selalu nyamperin kamu di tahun ini dan di tahun-tahun berikutnya. Semoga senyum kamu ngga pernah ilang, kebaikan selalu nempel di diri kamu, dan perlindungan selalu ada di sekitar kamu yaa.

Happy birthday, ifaan sayangkuu! 🎂
Semoga di usia 19 ini, kamu makin bahagia, makin kuat, makin keren, dan selalu dikelilingi orang-orang yang sayang sama kamu (termasuk aku, jelas dong!). I can't wait to see all the amazing things you'll achieve this year.

Big thanks for youuu karna kamu udah jadi orang yang selalu sabar, selalu ada, dan selalu bikin aku ngerasa dicintai dengan cara yang paling tulus. Plis jangan pernah berubah yaa. You are my favorite person — the one who always makes my heart feel safe and happy. Thank you for staying and loving me with all your heart.

I love you, and I hope this year brings you more joy, more strength, and everything you've been praying for.

#myfavoriteperson`,
};

/* ---------- apply config ---------- */
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");

document.getElementById("ageText").textContent = CONFIG.age;
document.getElementById("plName").textContent = CONFIG.playlistName;
document.getElementById("plBy").textContent = CONFIG.playlistBy;

/* ============================================================
   CUTE CAT BUILDER — wajah berganti ekspresi dengan cepat
   ============================================================ */
const CAT_BODY = `
  <path class="tail" d="M165 138 C196 138 198 96 180 88 C171 84 166 94 173 100 C184 108 180 128 158 130 Z"
        fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round"/>
  <ellipse class="paw pawL" cx="80" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <ellipse class="paw pawR" cx="120" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <g class="cat-body" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round">
    <path d="M52 58 L42 14 L90 42 Z"/>
    <path d="M148 58 L158 14 L110 42 Z"/>
    <path d="M100 38 C154 38 174 80 174 112 C174 150 144 166 100 166 C56 166 26 150 26 112 C26 80 46 38 100 38 Z"/>
  </g>
  <path d="M55 52 L49 26 L78 44 Z" fill="#bdeafc"/>
  <path d="M145 52 L151 26 L122 44 Z" fill="#bdeafc"/>
  <g class="whiskers" stroke="#3a4a7a" stroke-width="2" stroke-linecap="round" opacity="0.75">
    <path d="M36 100 h28"/><path d="M34 110 h30"/>
    <path d="M164 100 h-28"/><path d="M166 110 h-30"/>
  </g>`;

const BLUSH = `
  <ellipse cx="62" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>
  <ellipse cx="138" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>`;
const BLUSH_BIG = `
  <ellipse cx="60" cy="118" rx="13" ry="7" fill="#f7b7c8" opacity="0.95"/>
  <ellipse cx="140" cy="118" rx="13" ry="7" fill="#f7b7c8" opacity="0.95"/>`;

const STROKE = `fill="none" stroke="#2b3559" stroke-width="3" stroke-linecap="round"`;

/* tiap mood = daftar ekspresi (wajah) yang akan diputar bergantian cepat */
const EXPRESSIONS = {
  happy: [
    // mata bulat + mulut nganga senyum
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M86 106 Q100 128 114 106 Q100 114 86 106 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    // mata happy ^ ^ + senyum
    `<path d="M70 99 q8 -11 16 0" ${STROKE}/><path d="M114 99 q8 -11 16 0" ${STROKE}/>
     <path d="M88 108 Q100 122 112 108" ${STROKE}/>`,
    // mata kedip (garis) + mulut o
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <ellipse cx="100" cy="114" rx="7" ry="8" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    // mata berbinar :D
    `<circle cx="78" cy="96" r="7" fill="#2b3559"/><circle cx="80" cy="93" r="2.4" fill="#fff"/>
     <circle cx="122" cy="96" r="7" fill="#2b3559"/><circle cx="124" cy="93" r="2.4" fill="#fff"/>
     <path d="M84 108 Q100 130 116 108 Q100 116 84 108 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
  ],
  normal: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M86 106 Q100 128 114 106 Q100 114 86 106 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M88 110 Q100 120 112 110" ${STROKE}/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <path d="M88 110 Q100 120 112 110" ${STROKE}/>`,
    `<path d="M70 99 q8 -11 16 0" ${STROKE}/><path d="M114 99 q8 -11 16 0" ${STROKE}/>
     <path d="M88 108 Q100 124 112 108" ${STROKE}/>`,
  ],
  curious: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="100" cy="114" rx="6" ry="7" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="82" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="126" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="104" cy="114" rx="5" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <ellipse cx="100" cy="114" rx="6" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<ellipse cx="74" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="118" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <ellipse cx="96" cy="114" rx="6" ry="7" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
  ],
  angry: [
    `<path d="M68 88 l18 8 m-18 0 l18 -8" ${STROKE}/><path d="M132 88 l-18 8 m18 0 l-18 -8" ${STROKE}/>
     <path d="M86 122 Q100 110 114 122" ${STROKE}/>`,
    `<path d="M68 90 l18 6 m-18 2 l18 -8" ${STROKE}/><path d="M132 90 l-18 6 m18 2 l-18 -8" ${STROKE}/>
     <ellipse cx="100" cy="120" rx="7" ry="6" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M68 86 l18 10 m-18 2 l18 -10" ${STROKE}/><path d="M132 86 l-18 10 m18 2 l-18 -10" ${STROKE}/>
     <path d="M84 124 Q100 108 116 124" ${STROKE}/>`,
    `<path d="M70 92 h16" ${STROKE}/><path d="M114 92 h16" ${STROKE}/>
     <path d="M86 122 Q100 112 114 122" ${STROKE}/>`,
  ],
};

function buildCat(mood) {
  const list = EXPRESSIONS[mood] || EXPRESSIONS.normal;
  const arms = mood === "arms"
    ? `<g stroke="#3a4a7a" stroke-width="3" stroke-linecap="round" fill="none">
         <path class="arm armL" d="M52 70 C30 52 26 30 30 22"/>
         <path class="arm armR" d="M148 70 C170 52 174 30 170 22"/>
       </g>` : "";
  const faceMood = mood === "arms" ? "happy" : mood;
  const faces = (EXPRESSIONS[faceMood] || list)
    .map((f) => `<g class="face">${f}</g>`)
    .join("");
  const blush = (faceMood === "angry") ? BLUSH_BIG : BLUSH;
  return `<svg class="cat" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${arms}${CAT_BODY}${blush}
    <g class="faces">${faces}</g>
  </svg>`;
}

document.querySelectorAll(".cat-wrap[data-cat]").forEach((wrap) => {
  wrap.insertAdjacentHTML("afterbegin", buildCat(wrap.dataset.cat));
});

/* tap kucing -> mantul lalu lanjut melompat lagi */
document.addEventListener("click", (e) => {
  const cat = e.target.closest(".cat");
  if (!cat) return;
  cat.classList.remove("boing");
  void cat.offsetWidth;
  cat.classList.add("boing");
  spawnHearts(6);
  setTimeout(() => cat.classList.remove("boing"), 560);
});


let currentSongIndex = 0;
const songList = document.getElementById("songList");

function renderPlaylist() {
  songList.innerHTML = "";
  CONFIG.songs.forEach((s, i) => {
    const li = document.createElement("li");
    const isPlaying = i === currentSongIndex && musicToggle.classList.contains("playing");

    li.innerHTML =
      `<span class="sp-num">${isPlaying ? '<div class="visualizer"><span></span><span></span><span></span><span></span></div>' : i + 1}</span>` +
      `<span><span class="sp-song">${s.song}</span><br/><span class="sp-artist">${s.artist}</span></span>` +
      `<span class="sp-time">${s.time}</span>`;

    if (i === currentSongIndex) {
      li.style.color = "#1ed760";
    }

    li.addEventListener("click", () => {
      playSong(i);
    });

    songList.appendChild(li);
  });
}

function playSong(index) {
  currentSongIndex = index;
  const song = CONFIG.songs[index];
  bgm.src = song.src;
  bgm.load();

  bgm.play()
    .then(() => {
      musicToggle.classList.add("playing");
      renderPlaylist();
    })
    .catch((err) => {
      console.warn(`Gagal memutar ${song.src}, fallback ke song.mp3:`, err);
      // Fallback ke song.mp3 jika file tidak ditemukan
      bgm.src = "lagu2.mp3";
      bgm.load();
      bgm.play().then(() => {
        musicToggle.classList.add("playing");
        renderPlaylist();
      }).catch(() => { });
    });
}

// Inisialisasi awal list lagu
renderPlaylist();

// Putar lagu berikutnya secara otomatis saat lagu selesai
bgm.addEventListener("ended", () => {
  const nextIndex = (currentSongIndex + 1) % CONFIG.songs.length;
  playSong(nextIndex);
});

/* ---------- screen navigation ---------- */
const screens = document.querySelectorAll(".screen");
let letterTyped = false;

function showScreen(id) {
  screens.forEach((s) => {
    s.classList.toggle("active", s.dataset.screen === id);
  });
  spawnHearts(8);

  if (id === "song") tryPlayMusic();
  if (id === "letter") {
    typeLetter();
    setTimeout(shootConfetti, 300);
  }
  if (id === "gate") resetPin();
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.go));
});

/* ---------- password keypad ---------- */
const pinDots = document.getElementById("pinDots");
const keypad = document.getElementById("keypad");
let pin = "";

function renderPin() {
  pinDots.querySelectorAll("span").forEach((d, i) => {
    d.classList.toggle("filled", i < pin.length);
  });
}
function resetPin() {
  pin = "";
  renderPin();
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const key = btn.dataset.key;

  if (key === "del") {
    pin = pin.slice(0, -1);
  } else if (pin.length < 6) {
    pin += key;
  }
  renderPin();

  if (pin.length === 6) {
    setTimeout(checkPin, 180);
  }
});

function checkPin() {
  if (pin === CONFIG.password) {
    spawnHearts(20);
    shootConfetti();
    showScreen("intro");
  } else {
    pinDots.classList.add("shake");
    setTimeout(() => {
      pinDots.classList.remove("shake");
      resetPin();
    }, 500);
  }
}

/* ---------- "noo" button runs away ---------- */
const nooBtn = document.getElementById("nooBtn");
let dodges = 0;
function dodge() {
  dodges++;
  const dx = (Math.random() - 0.5) * 180;
  const dy = (Math.random() - 0.5) * 120;
  nooBtn.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 12}deg)`;
}
nooBtn.addEventListener("mouseenter", dodge);
nooBtn.addEventListener("touchstart", (e) => {
  // di mobile: 2x sentuh pertama kabur, lalu baru ke layar marah
  if (dodges < 2) { e.preventDefault(); dodge(); }
});

/* ---------- typing letter ---------- */
const letterEl = document.getElementById("letterText");
function typeLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const text = CONFIG.letter;
  letterEl.textContent = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  letterEl.after(cursor);

  let i = 0;
  (function step() {
    if (i <= text.length) {
      letterEl.textContent = text.slice(0, i);
      i++;
      setTimeout(step, 28);
    } else {
      cursor.remove();
      spawnHearts(24);
    }
  })();
}

/* ---------- background music ---------- */
// Set lagu pertama saat halaman dimuat
bgm.src = CONFIG.songs[currentSongIndex].src;

function tryPlayMusic() {
  bgm.volume = 0.5;
  bgm.play()
    .then(() => {
      musicToggle.classList.add("playing");
      renderPlaylist();
    })
    .catch(() => {
      // Fallback ke song.mp3 jika lagu pertama (lagu2.mp3) belum ada di folder
      if (bgm.src.split("/").pop() !== "lagu2.mp3") {
        bgm.src = "lagu2.mp3";
        bgm.load();
        bgm.play().then(() => {
          musicToggle.classList.add("playing");
          renderPlaylist();
        }).catch(() => { });
      }
    });
}

musicToggle.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play().then(() => {
      musicToggle.classList.add("playing");
      renderPlaylist();
    }).catch(() => {
      // Coba fallback jika error saat klik tombol play
      if (bgm.src.split("/").pop() !== "lagu2.mp3") {
        bgm.src = "lagu2.mp3";
        bgm.load();
        bgm.play().then(() => {
          musicToggle.classList.add("playing");
          renderPlaylist();
        }).catch(() => { });
      }
    });
  } else {
    bgm.pause();
    musicToggle.classList.remove("playing");
    renderPlaylist();
  }
});

/* ---------- mulai musik dari awal ---------- */
let musicStarted = false;
function startMusicOnce() {
  if (musicStarted) return;
  musicStarted = true;
  tryPlayMusic();
}
/* coba langsung saat halaman dibuka (mungkin diblok browser) */
window.addEventListener("load", () => {
  bgm.volume = 0.5;
  bgm.src = CONFIG.songs[currentSongIndex].src;
  bgm.play()
    .then(() => {
      musicStarted = true;
      musicToggle.classList.add("playing");
      renderPlaylist();
    })
    .catch(() => {
      // Auto fallback ke song.mp3 jika tidak ditemukan
      bgm.src = "lagu2.mp3";
      bgm.load();
      bgm.play()
        .then(() => {
          musicStarted = true;
          musicToggle.classList.add("playing");
          renderPlaylist();
        })
        .catch(() => { });
    });
});
/* kalau diblok, mulai pada interaksi pertama */
["pointerdown", "touchstart", "keydown", "click"].forEach((ev) =>
  document.addEventListener(ev, startMusicOnce, { passive: true })
);

/* ---------- floating hearts ---------- */
const heartsBg = document.getElementById("heartsBg");
const HEART_EMOJI = ["💙", "🩵", "🤍", "💛", "⭐", "✨", "🦋", "🎈", "🫧"];

function spawnHearts(count) {
  for (let n = 0; n < count; n++) {
    const h = document.createElement("span");
    h.className = "fh";
    h.textContent = HEART_EMOJI[(Math.random() * HEART_EMOJI.length) | 0];
    h.style.left = Math.random() * 100 + "%";
    h.style.bottom = "-30px";
    h.style.fontSize = 16 + Math.random() * 24 + "px";
    h.style.animationDuration = 3 + Math.random() * 5 + "s";
    heartsBg.appendChild(h);
    setTimeout(() => h.remove(), 8500);
  }
}

/* ambient hearts */
setInterval(() => spawnHearts(5), 1000);
spawnHearts(20);

/* ---------- confetti ---------- */
function shootConfetti() {
  const colors = ['#ff4b4b', '#ffb700', '#00e7df', '#5b7bf0', '#ff84ca'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = 50 + (Math.random() - 0.5) * 10 + "%";
    c.style.top = "50%";
    c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const velocity = 50 + Math.random() * 150;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity - 100;
    c.style.setProperty('--tx', `${tx}vw`);
    c.style.setProperty('--ty', `${ty}vh`);
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2000);
  }
}