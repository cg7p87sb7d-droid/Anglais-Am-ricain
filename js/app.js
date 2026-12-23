/* ============================================
   PARLE COMME UN AMÉRICAIN — Logique applicative
   Navigation, TTS américain, quiz, progression
   ============================================ */

"use strict";

/* ————— État & progression ————— */
const STORAGE_KEY = "parle-americain-v1";
let state = {
  lessonsDone: {},   // catId -> true
  wordsLearned: {},  // "catId:index" -> true
  bestQuiz: 0,
  streak: 0,
  lastActive: null,  // date ISO du dernier jour actif
  voiceURI: null,    // voix de prononciation choisie
  speechRate: 0.9    // vitesse de prononciation
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch (e) { /* ignore */ }
  updateStreak();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActive === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (state.lastActive === yesterday) {
    state.streak += 1;
  } else if (state.lastActive !== null) {
    state.streak = 1;
  } else {
    state.streak = 1;
  }
  state.lastActive = today;
  saveState();
}

function touchActivity() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActive !== today) updateStreak();
}

/* ————— Synthèse vocale américaine ————— */
let usVoices = [];
let currentUtterance = null;
let preferredVoiceURI = null;   // voix choisie par l'utilisateur
let speechRate = 0.9;           // vitesse de prononciation

/* Priorité de qualité des voix US (meilleures en premier) */
const VOICE_PRIORITY = [
  /samantha/i, /alex/i, /ava/i, /allison/i, /susan/i,
  /google us english/i, /google.*us/i,
  /karen/i, /moira/i, /tessa/i, /fiona/i,
  /daniel/i, /arthur/i, /oliver/i,
  /zira/i, /david/i, /mark/i, /guy/i
];

function scoreVoice(v) {
  let score = 0;
  if (v.lang === "en-US") score += 100;
  else if (v.lang && v.lang.startsWith("en")) score += 20;
  VOICE_PRIORITY.forEach((re, i) => {
    if (re.test(v.name)) score += (100 - i * 5);
  });
  if (/enhanced|premium|neural/i.test(v.name)) score += 50;
  if (/google/i.test(v.name)) score += 30;
  return score;
}

function loadVoicesUS() {
  if (!("speechSynthesis" in window)) return;
  const all = speechSynthesis.getVoices();
  usVoices = all
    .filter(v => v.lang === "en-US" || (v.lang && v.lang.startsWith("en")))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
  populateVoiceSelect();
}

if ("speechSynthesis" in window) {
  loadVoicesUS();
  speechSynthesis.onvoiceschanged = loadVoicesUS;
}

function getActiveVoice() {
  if (preferredVoiceURI) {
    const v = usVoices.find(x => x.voiceURI === preferredVoiceURI);
    if (v) return v;
  }
  const us = usVoices.filter(v => v.lang === "en-US");
  return us[0] || usVoices[0] || null;
}

function speakTTS(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = speechRate;
  u.pitch = 1.0;
  const v = getActiveVoice();
  if (v) { u.voice = v; u.lang = v.lang; }
  u.onend = () => { currentUtterance = null; if (onEnd) onEnd(); };
  u.onerror = () => { currentUtterance = null; if (onEnd) onEnd(); };
  currentUtterance = u;
  speechSynthesis.speak(u);
}

/* Joue le MP3 pré-enregistré si disponible, sinon la voix du téléphone */
function speak(text, onEnd, audioPath) {
  if (audioPath) {
    const audio = new Audio("audio/am/" + audioPath);
    let settled = false;
    const fallback = () => { if (!settled) { settled = true; speakTTS(text, onEnd); } };
    audio.onended = () => { if (!settled) { settled = true; if (onEnd) onEnd(); } };
    audio.onerror = fallback;
    stopSpeaking();
    audio.play().catch(fallback);
    return;
  }
  speakTTS(text, onEnd);
}

function stopSpeaking() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  currentUtterance = null;
}

/* ————— Navigation ————— */
const views = {
  home: document.getElementById("view-home"),
  lesson: document.getElementById("view-lesson"),
  quiz: document.getElementById("view-quiz"),
  profile: document.getElementById("view-profile")
};

function showView(name) {
  Object.values(views).forEach(v => v.classList.remove("active"));
  if (views[name]) views[name].classList.add("active");
  document.querySelectorAll(".nav-btn[data-view]").forEach(b => {
    b.classList.toggle("active", b.dataset.view === name);
  });
  updatePremiumBadge();
  stopSpeaking();
  hideTTSBar();
  window.scrollTo(0, 0);
  if (name === "profile") renderProfile();
  if (name === "home") renderHome();
}

function updatePremiumBadge() {
  const badge = document.getElementById("premium-badge");
  if (badge) badge.style.display = License.isPremium() ? "flex" : "none";
}

document.querySelectorAll(".nav-btn[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.view === "quiz") startQuiz();
    else showView(btn.dataset.view);
  });
});

/* ————— Décor SVG animé de fond ————— */
function renderBgDecor() {
  const stars = [];
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 100, y = Math.random() * 70;
    const dur = (2 + Math.random() * 4).toFixed(1);
    const del = (Math.random() * 5).toFixed(1);
    stars.push(`<circle cx="${x}%" cy="${y}%" r="1.5" fill="#8fa3d4" opacity="0.4">
      <animate attributeName="opacity" values="0.1;0.8;0.1" dur="${dur}s" begin="${del}s" repeatCount="indefinite"/>
    </circle>`);
  }
  document.getElementById("bg-decor").innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      ${stars.join("")}
      <ellipse cx="80%" cy="20%" rx="300" ry="120" fill="#00e5ff" opacity="0.04">
        <animateTransform attributeName="transform" type="translate" values="0 0; -40 20; 0 0" dur="30s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="20%" cy="80%" rx="250" ry="100" fill="#8a5af0" opacity="0.05">
        <animateTransform attributeName="transform" type="translate" values="0 0; 40 -20; 0 0" dur="25s" repeatCount="indefinite"/>
      </ellipse>
    </svg>`;
}

/* ————— Accueil ————— */
function renderHome() {
  document.getElementById("stat-lessons").textContent = Object.keys(state.lessonsDone).length;
  document.getElementById("stat-words").textContent = Object.keys(state.wordsLearned).length;
  document.getElementById("stat-quiz").textContent = state.bestQuiz + "%";
  document.getElementById("streak-count").textContent = state.streak;

  const grid = document.getElementById("category-grid");
  grid.innerHTML = "";
  const premium = License.isPremium();
  CATEGORIES.forEach(cat => {
    const done = state.lessonsDone[cat.id];
    const locked = cat.premium && !premium;
    const card = document.createElement("button");
    card.className = "category-card" + (locked ? " locked" : "");
    card.innerHTML = `
      <div class="cat-icon" style="background:${cat.couleur}22">${locked ? "🔒" : cat.icon}</div>
      <div class="cat-info">
        <div class="cat-title">${cat.titre}</div>
        <div class="cat-sub">${locked ? "Premium — débloquez avec une clé" : cat.sousTitre}</div>
      </div>
      <span class="cat-count">${locked ? "👑" : cat.phrases.length + " phrases"}</span>
      ${done ? '<span class="cat-done">✓</span>' : ""}
    `;
    card.addEventListener("click", () => {
      if (locked) { showView("profile"); }
      else openLesson(cat.id);
    });
    grid.appendChild(card);
  });
}

document.getElementById("btn-start").addEventListener("click", () => {
  const next = CATEGORIES.find(c => !state.lessonsDone[c.id]) || CATEGORIES[0];
  openLesson(next.id);
});

/* ————— Leçon ————— */
let currentCat = null;
let listenAllQueue = [];

function openLesson(catId) {
  currentCat = CATEGORIES.find(c => c.id === catId);
  if (!currentCat) return;
  if (currentCat.premium && !License.isPremium()) {
    showView("profile");
    return;
  }
  touchActivity();

  document.getElementById("lesson-title").textContent =
    currentCat.icon + " " + currentCat.titre;
  document.getElementById("lesson-subtitle").textContent = currentCat.sousTitre;

  const list = document.getElementById("phrase-list");
  list.innerHTML = "";
  currentCat.phrases.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "phrase-card";
    card.style.animationDelay = (i * 0.05) + "s";
    const key = currentCat.id + ":" + i;
    const learned = state.wordsLearned[key];
    card.innerHTML = `
      <div class="phrase-top">
        <span class="phrase-num">${i + 1}</span>
        <span class="phrase-en">${p.en}</span>
        <button class="speak-btn" data-i="${i}" title="Écouter la prononciation">🔊</button>
      </div>
      <div class="phrase-fr">${p.fr}</div>
      ${p.note ? `<div class="phrase-note">${p.note}</div>` : ""}
      ${learned ? '<div style="margin-top:8px;font-size:0.75rem;color:var(--accent-green)">✓ Apprise</div>' : ""}
    `;
    card.querySelector(".speak-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      btn.classList.add("speaking");
      speak(p.en, () => btn.classList.remove("speaking"), currentCat.id + "_" + i + ".mp3");
      markLearned(key);
    });
    list.appendChild(card);
  });

  document.getElementById("lesson-progress").style.width = "0%";
  document.getElementById("btn-lesson-done").style.display = "none";
  showView("lesson");
}

function markLearned(key) {
  if (!state.wordsLearned[key]) {
    state.wordsLearned[key] = true;
    saveState();
  }
}

document.getElementById("btn-back-home").addEventListener("click", () => showView("home"));

document.getElementById("btn-listen-all").addEventListener("click", () => {
  if (!currentCat) return;
  listenAllQueue = currentCat.phrases.map((p, i) => ({
    en: p.en, audio: currentCat.id + "_" + i + ".mp3"
  }));
  playNextInQueue();
  showTTSBar("Lecture de toute la leçon…", true);
});

function playNextInQueue() {
  const item = listenAllQueue.shift();
  if (!item) { hideTTSBar(); return; }
  showTTSBar(item.en, false);
  speak(item.en, playNextInQueue, item.audio);
}

document.getElementById("btn-lesson-done").addEventListener("click", () => {
  if (currentCat) {
    state.lessonsDone[currentCat.id] = true;
    saveState();
  }
  showView("home");
});

/* ————— Réglages de prononciation ————— */
function populateVoiceSelect() {
  const select = document.getElementById("voice-select");
  if (!select) return;
  select.innerHTML = "";
  if (!usVoices.length) {
    select.innerHTML = '<option>Aucune voix disponible</option>';
    document.getElementById("voice-info").textContent =
      "Aucune voix English trouvée. Sur iPhone : Réglages → Accessibilité → Contenu énoncé → Voix → téléchargez une voix English (US).";
    return;
  }
  usVoices.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.voiceURI;
    opt.textContent = v.name + (v.lang === "en-US" ? " 🇺🇸" : " (" + v.lang + ")");
    if (v.voiceURI === getActiveVoice()?.voiceURI) opt.selected = true;
    select.appendChild(opt);
  });
  const active = getActiveVoice();
  document.getElementById("voice-info").textContent = active
    ? "Voix active : " + active.name + " — testez avec une phrase ci-dessous."
    : "";
}

function renderVoiceSettings() {
  preferredVoiceURI = state.voiceURI;
  speechRate = state.speechRate || 0.9;
  populateVoiceSelect();
  document.querySelectorAll(".speed-btn").forEach(b => {
    b.classList.toggle("active", parseFloat(b.dataset.speed) === speechRate);
  });
}

document.getElementById("voice-select").addEventListener("change", (e) => {
  state.voiceURI = e.target.value;
  preferredVoiceURI = state.voiceURI;
  saveState();
  speak("Hello! This is how I sound. What's up?");
});

document.querySelectorAll(".speed-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    speechRate = parseFloat(btn.dataset.speed);
    state.speechRate = speechRate;
    saveState();
    document.querySelectorAll(".speed-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    speak("Hello! This is how I sound at this speed.");
  });
});

/* ————— Barre TTS flottante ————— */
let ttsQueueMode = false;

function showTTSBar(text, queueMode) {
  const bar = document.getElementById("tts-bar");
  bar.style.display = "flex";
  document.getElementById("tts-text").textContent = text;
  document.getElementById("tts-status").textContent = queueMode ? "📻 Lecture en continu" : "🔊 Prononciation US";
  ttsQueueMode = queueMode;
}

function hideTTSBar() {
  document.getElementById("tts-bar").style.display = "none";
  listenAllQueue = [];
  ttsQueueMode = false;
}

document.getElementById("tts-play").addEventListener("click", () => {
  const text = document.getElementById("tts-text").textContent;
  if (text) speak(text);
});

document.getElementById("tts-close").addEventListener("click", () => {
  stopSpeaking();
  hideTTSBar();
});

/* ————— Quiz ————— */
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function startQuiz() {
  // Génère 10 questions à partir du contenu accessible
  const premium = License.isPremium();
  const all = [];
  CATEGORIES.forEach(cat => {
    if (cat.premium && !premium) return;
    cat.phrases.forEach((p, i) => all.push({ ...p, cat: cat.titre, key: cat.id + ":" + i }));
  });
  // Mélange
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  quizQuestions = all.slice(0, 10).map(p => {
    const type = Math.random() < 0.5 ? "traduction" : "expression";
    // 2 mauvaises réponses aléatoires
    const others = all.filter(x => x.en !== p.en).sort(() => Math.random() - 0.5).slice(0, 2);
    const options = [p, ...others].sort(() => Math.random() - 0.5);
    return { ...p, type, options };
  });
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  document.getElementById("quiz-result").style.display = "none";
  document.getElementById("quiz-body").style.display = "flex";
  renderQuizQuestion();
  showView("quiz");
}

function renderQuizQuestion() {
  if (quizIndex >= quizQuestions.length) { showQuizResult(); return; }
  quizAnswered = false;
  const q = quizQuestions[quizIndex];

  document.getElementById("quiz-counter").textContent =
    `Question ${quizIndex + 1} / ${quizQuestions.length}`;
  document.getElementById("quiz-score").textContent = quizScore;
  document.getElementById("quiz-progress").style.width =
    (100 * quizIndex / quizQuestions.length) + "%";

  const body = document.getElementById("quiz-body");
  const isTrad = q.type === "traduction";
  body.innerHTML = `
    <div class="quiz-question">
      <div class="quiz-q-label">${isTrad ? "Que signifie cette expression ?" : "Comment dit-on cela en anglais ?"}</div>
      <div class="quiz-q-text">${isTrad ? q.en : q.fr}</div>
      ${isTrad ? `<div class="quiz-q-fr">${q.cat}</div>` : ""}
      <button class="speak-btn" id="quiz-speak" style="margin:14px auto 0" title="Écouter">🔊</button>
    </div>
    <div class="quiz-options"></div>
    <div id="quiz-feedback"></div>
  `;

  document.getElementById("quiz-speak").addEventListener("click", () =>
    speak(q.en, null, q.key ? q.key.replace(":", "_") + ".mp3" : null));

  const optionsDiv = body.querySelector(".quiz-options");
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = isTrad ? opt.fr : opt.en;
    btn.addEventListener("click", () => answerQuiz(opt.en === q.en, btn, q));
    optionsDiv.appendChild(btn);
  });
}

function answerQuiz(correct, btn, q) {
  if (quizAnswered) return;
  quizAnswered = true;
  if (correct) quizScore++;
  document.getElementById("quiz-score").textContent = quizScore;
  markLearned(q.key);

  const options = document.querySelectorAll(".quiz-option");
  options.forEach(o => {
    o.disabled = true;
    const txt = o.textContent;
    const isRight = q.type === "traduction" ? txt === q.fr : txt === q.en;
    if (isRight) o.classList.add("correct");
  });
  if (!correct) btn.classList.add("wrong");

  const fb = document.getElementById("quiz-feedback");
  fb.innerHTML = `
    <div class="quiz-feedback ${correct ? "good" : "bad"}">
      ${correct ? "✓ Bravo ! Bien joué !" : "✗ La bonne réponse : « " + q.en + " » = " + q.fr}
    </div>
    <button class="btn btn-primary quiz-next" id="quiz-next-btn">
      ${quizIndex + 1 < quizQuestions.length ? "Question suivante →" : "Voir mon résultat 🏁"}
    </button>
  `;
  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    quizIndex++;
    renderQuizQuestion();
  });
  speak(q.en, null, q.key ? q.key.replace(":", "_") + ".mp3" : null);
}

function showQuizResult() {
  document.getElementById("quiz-body").style.display = "none";
  const pct = Math.round(100 * quizScore / quizQuestions.length);
  if (pct > state.bestQuiz) { state.bestQuiz = pct; saveState(); }
  touchActivity();

  const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪";
  const msg = pct >= 80 ? "Excellent ! Tu parles comme un pro !"
    : pct >= 50 ? "Bien joué ! Continue comme ça !"
    : "Bon début ! Réessaie pour progresser !";

  const res = document.getElementById("quiz-result");
  res.style.display = "block";
  res.innerHTML = `
    <div class="quiz-result-emoji">${emoji}</div>
    <h3>Quiz terminé !</h3>
    <div class="quiz-result-score">${quizScore} / ${quizQuestions.length}</div>
    <p>${msg}</p>
    <button class="btn btn-primary btn-lg" id="quiz-again">↻ Refaire un quiz</button>
    <button class="btn btn-icon" id="quiz-home" style="margin:12px auto 0">← Accueil</button>
  `;
  document.getElementById("quiz-again").addEventListener("click", startQuiz);
  document.getElementById("quiz-home").addEventListener("click", () => showView("home"));
}

document.getElementById("btn-back-quiz").addEventListener("click", () => showView("home"));

/* ————— Profil ————— */
function renderProfile() {
  document.getElementById("p-lessons").textContent = Object.keys(state.lessonsDone).length;
  document.getElementById("p-words").textContent = Object.keys(state.wordsLearned).length;
  document.getElementById("p-streak").textContent = state.streak;
  document.getElementById("p-quiz").textContent = state.bestQuiz + "%";

  const premium = License.isPremium();
  const status = document.getElementById("license-status");
  const activate = document.getElementById("license-activate");
  if (premium) {
    status.innerHTML = '<div class="license-badge">👑 Premium actif — merci !</div>';
    activate.style.display = "none";
    document.getElementById("btn-deactivate-license").style.display = "block";
  } else {
    status.innerHTML = '<div class="license-badge free">Version gratuite — 2 catégories incluses</div>';
    activate.style.display = "block";
    document.getElementById("btn-deactivate-license").style.display = "none";
  }
  renderVoiceSettings();
}

/* ————— Activation de licence ————— */
document.getElementById("license-btn").addEventListener("click", async () => {
  const input = document.getElementById("license-input");
  const msg = document.getElementById("license-msg");
  const key = input.value.trim();
  if (!key) { msg.textContent = "Entrez votre clé."; msg.className = "license-msg err"; return; }
  msg.textContent = "Vérification…";
  msg.className = "license-msg";
  const ok = await License.activate(key);
  if (ok) {
    msg.textContent = "🎉 Licence activée ! Tout le contenu est débloqué.";
    msg.className = "license-msg ok";
    input.value = "";
    updatePremiumBadge();
    renderProfile();
    renderHome();
  } else {
    msg.textContent = "Clé invalide. Vérifiez et réessayez.";
    msg.className = "license-msg err";
  }
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Effacer toute votre progression ?")) {
    state = { lessonsDone: {}, wordsLearned: {}, bestQuiz: 0, streak: 0, lastActive: null };
    saveState();
    renderProfile();
    renderHome();
  }
});

document.getElementById("btn-deactivate-license").addEventListener("click", () => {
  if (!confirm("Désactiver le Premium sur cet appareil ?")) return;
  License.deactivate();
  updatePremiumBadge();
  renderProfile();
  renderHome();
});

/* ————— Conversation rapide (bouton central) ————— */
document.getElementById("btn-quick-talk").addEventListener("click", () => {
  // Phrase aléatoire pour pratique orale rapide (contenu accessible uniquement)
  const premium = License.isPremium();
  const all = [];
  CATEGORIES.forEach(cat => {
    if (cat.premium && !premium) return;
    cat.phrases.forEach((p, i) => all.push({ ...p, key: cat.id + ":" + i }));
  });
  const p = all[Math.floor(Math.random() * all.length)];
  showTTSBar(p.en + "  —  " + p.fr, false);
  speak(p.en, null, p.key.replace(":", "_") + ".mp3");
});

/* ————— Init ————— */
loadState();
renderBgDecor();
renderHome();
updatePremiumBadge();
