// ================= MUSIC =================
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await bgMusic.play();
      isPlaying = true;
      musicBtn.textContent = "⏸ Pause Music";
    } else {
      bgMusic.pause();
      isPlaying = false;
      musicBtn.textContent = "▶ Play Music";
    }
  } catch (e) {
    alert("Tap again to allow music 🎶 (Some phones block autoplay)");
  }
});

// ================= COUNTDOWN =================
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minsEl = document.getElementById("mins");
const secsEl = document.getElementById("secs");

function getNextValentines(){
  const now = new Date();
  const year = now.getFullYear();
  let v = new Date(year, 1, 14, 0, 0, 0);
  if (now > v) v = new Date(year + 1, 1, 14, 0, 0, 0);
  return v;
}

const targetDate = getNextValentines();

function updateCountdown(){
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minsEl.textContent = String(mins).padStart(2, "0");
  secsEl.textContent = String(secs).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ================= BUTTERFLIES =================
const butterflies = document.getElementById("butterflies");

function spawnButterfly(){
  const b = document.createElement("div");
  b.className = "butterfly";
  b.textContent = Math.random() > 0.5 ? "🦋" : "✨";

  const left = Math.random() * 100;
  const duration = 10 + Math.random() * 12;
  const size = 14 + Math.random() * 22;

  b.style.left = `${left}vw`;
  b.style.animationDuration = `${duration}s`;
  b.style.fontSize = `${size}px`;

  butterflies.appendChild(b);

  setTimeout(() => b.remove(), duration * 1000);
}

setInterval(spawnButterfly, 800);
for(let i=0;i<10;i++) spawnButterfly();

// ================= GALLERY =================
const photoSlots = document.querySelectorAll(".photo-slot");

photoSlots.forEach((slot) => {
  const file = slot.getAttribute("data-photo");

  const img = new Image();
  img.src = file;

  img.onload = () => {
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.style.display = "block";
    img.style.borderRadius = "20px";
    slot.appendChild(img);
  };

  // If image doesn't exist, keep it empty (authentic, no prompts)
});

// ================= CHOOSE & REVEAL (ONLY ONE) =================
const cards = document.querySelectorAll(".flip-card");
const chosenNote = document.getElementById("chosenNote");

let alreadyChosen = false;

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (alreadyChosen) return;

    alreadyChosen = true;
    card.classList.add("flipped");

    cards.forEach((c) => {
      if (c !== card) c.classList.add("locked");
    });

    chosenNote.style.display = "block";
  });
});

// ================= FINAL YES/NO =================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

yesBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  startHeartsRain();
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// NO button runs away
noBtn.addEventListener("mouseenter", () => moveNoButton());
noBtn.addEventListener("click", () => moveNoButton());

function moveNoButton(){
  const parent = noBtn.parentElement;
  const parentRect = parent.getBoundingClientRect();

  const x = Math.random() * (parentRect.width - noBtn.offsetWidth);
  const y = Math.random() * (parentRect.height - noBtn.offsetHeight);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// ================= FALLING HEARTS =================
const hearts = document.getElementById("hearts");

function startHeartsRain(){
  for (let i = 0; i < 40; i++) createHeart();
}

function createHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "❤️" : "💖";

  const left = Math.random() * 100;
  const duration = 2.5 + Math.random() * 2.5;
  const size = 14 + Math.random() * 22;

  heart.style.left = `${left}vw`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.fontSize = `${size}px`;

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

// ================= LYRICS READER (Spotify Style) =================
const poemPlay = document.getElementById("poemPlay");
const poemPause = document.getElementById("poemPause");
const poemRestart = document.getElementById("poemRestart");

const lyricsBox = document.getElementById("lyricsBox");
const lyricLines = Array.from(document.querySelectorAll(".lyric"));

let currentLine = 0;
let speaking = false;
let utterance = null;

// speed like song lyrics
const READ_SPEED = 1.02; // adjust if needed

function clearActive(){
  lyricLines.forEach(l => l.classList.remove("active"));
}

function highlightLine(i){
  clearActive();
  const line = lyricLines[i];
  if (!line) return;
  line.classList.add("active");

  // smooth auto-scroll like Spotify lyrics
  line.scrollIntoView({ behavior: "smooth", block: "center" });
}

function speakLine(i){
  const line = lyricLines[i];
  if (!line) return;

  highlightLine(i);

  const text = line.textContent;

  utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = READ_SPEED;
  utterance.pitch = 1.05;

  // Try to pick a nice voice automatically
  const voices = window.speechSynthesis.getVoices();
  const femaleVoice =
    voices.find(v => v.name.toLowerCase().includes("female")) ||
    voices.find(v => v.lang.toLowerCase().includes("en")) ||
    voices[0];

  if (femaleVoice) utterance.voice = femaleVoice;

  utterance.onend = () => {
    if (!speaking) return;
    currentLine++;
    if (currentLine < lyricLines.length) {
      speakLine(currentLine);
    } else {
      speaking = false;
    }
  };

  window.speechSynthesis.speak(utterance);
}

poemPlay.addEventListener("click", () => {
  if (speaking) return;

  speaking = true;

  // some phones need voices loaded first
  window.speechSynthesis.cancel();

  if (currentLine >= lyricLines.length) currentLine = 0;
  speakLine(currentLine);
});

poemPause.addEventListener("click", () => {
  speaking = false;
  window.speechSynthesis.cancel();
});

poemRestart.addEventListener("click", () => {
  speaking = false;
  window.speechSynthesis.cancel();
  currentLine = 0;
  clearActive();
  highlightLine(0);
});
