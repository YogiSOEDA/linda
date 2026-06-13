const whatsappNumber = "6283119877881";
const targetCaptures = 3;

const yesTemplate =
  "Hai, aku klik 'Ya' karena aku juga mau jalanin hubungan ini sama kamu. Makasih ya udah jujur dan manis banget. Yuk, kita mulai cerita indah kita dari sini.";

const noTemplate =
  "Hai, aku klik 'Tidak' dulu ya. Bukan karena kamu kurang baik, tapi aku belum bisa kasih jawaban yang kamu harapkan. Makasih karena sudah berani jujur dan memperlakukan aku dengan manis.";

const introCard = document.querySelector("#introCard");
const inviteCard = document.querySelector("#inviteCard");
const heartButton = document.querySelector("#heartButton");
const gameArea = document.querySelector("#gameArea");
const celebrationLayer = document.querySelector("#celebrationLayer");
const celebrationBanner = document.querySelector("#celebrationBanner");
const scoreLabel = document.querySelector("#scoreLabel");
const gameMessage = document.querySelector("#gameMessage");
const skipIntroButton = document.querySelector("#skipIntroButton");
const yesButton = document.querySelector("#yesButton");
const noButton = document.querySelector("#noButton");
const feedback = document.querySelector("#feedback");

let captures = 0;
let introFinished = false;

function createConfettiPiece(character, spreadX, spreadY, delay, color, spin, className) {
  const piece = document.createElement("span");
  piece.className = `confetti-piece ${className}`;
  piece.style.setProperty("--spread-x", `${spreadX}px`);
  piece.style.setProperty("--spread-y", `${spreadY}px`);
  piece.style.setProperty("--delay", `${delay}ms`);
  piece.style.setProperty("--piece-color", color);
  piece.style.setProperty("--spin", `${spin}deg`);

  if (character) {
    piece.textContent = character;
  }

  return piece;
}

function triggerCelebration() {
  const particleSpecs = [
    { character: "♥", x: -118, y: -78, delay: 0, color: "#d75244", spin: -28, className: "is-heart" },
    { character: "♥", x: 124, y: -88, delay: 40, color: "#ff9a7d", spin: 32, className: "is-heart" },
    { character: "♥", x: -96, y: 104, delay: 70, color: "#f17969", spin: -40, className: "is-heart" },
    { character: "♥", x: 108, y: 108, delay: 20, color: "#c94537", spin: 44, className: "is-heart" },
    { character: "", x: -146, y: -14, delay: 30, color: "#ffd7a1", spin: -120, className: "is-dot" },
    { character: "", x: 146, y: -8, delay: 60, color: "#ffe6c6", spin: 140, className: "is-dot" },
    { character: "", x: -46, y: -126, delay: 0, color: "#ffb29d", spin: -90, className: "is-dot" },
    { character: "", x: 28, y: -134, delay: 55, color: "#f9c97d", spin: 95, className: "is-dot" },
    { character: "", x: -24, y: 138, delay: 45, color: "#ffffff", spin: -108, className: "is-dot" },
    { character: "", x: 36, y: 142, delay: 80, color: "#ffd9d0", spin: 118, className: "is-dot" }
  ];

  gameArea.classList.add("is-celebrating");
  scoreLabel.classList.add("is-winning");
  celebrationBanner.textContent = "Yeay, hati kamu kebuka juga.";
  celebrationLayer.replaceChildren(celebrationBanner);

  particleSpecs.forEach((spec) => {
    const piece = createConfettiPiece(
      spec.character,
      spec.x,
      spec.y,
      spec.delay,
      spec.color,
      spec.spin,
      spec.className
    );
    celebrationLayer.append(piece);
  });

  window.setTimeout(() => {
    gameArea.classList.remove("is-celebrating");
    scoreLabel.classList.remove("is-winning");
    celebrationLayer.replaceChildren(celebrationBanner);
  }, 980);
}

function updateScore() {
  scoreLabel.textContent = `${captures} / ${targetCaptures} hati tertangkap`;
}

function updateGameMessage() {
  const remaining = targetCaptures - captures;

  if (remaining <= 0) {
    gameMessage.textContent = "Semua hati berhasil ditangkap. Buka pertanyaan rahasianya...";
    return;
  }

  if (remaining === 1) {
    gameMessage.textContent = "Tinggal satu lagi. Yang terakhir biasanya paling malu-malu.";
    return;
  }

  if (captures === 0) {
    gameMessage.textContent = "Oke, satu misi kecil: tangkap dulu tiga hati itu.";
    return;
  }

  gameMessage.textContent = "Bagus, lanjut. Hatinya mulai deg-degan dan makin susah diam.";
}

function placeHeart() {
  const maxLeft = Math.max(gameArea.clientWidth - heartButton.offsetWidth - 20, 0);
  const maxTop = Math.max(gameArea.clientHeight - heartButton.offsetHeight - 20, 0);
  const nextLeft = 10 + Math.random() * maxLeft;
  const nextTop = 10 + Math.random() * maxTop;

  heartButton.style.left = `${nextLeft}px`;
  heartButton.style.top = `${nextTop}px`;
}

function revealInvite() {
  if (introFinished) {
    return;
  }

  introFinished = true;
  heartButton.disabled = true;
  skipIntroButton.disabled = true;
  updateGameMessage();
  triggerCelebration();

  window.setTimeout(() => {
    introCard.classList.add("is-hidden");
  }, 880);

  window.setTimeout(() => {
    introCard.hidden = true;
    inviteCard.hidden = false;
    window.requestAnimationFrame(() => {
      inviteCard.classList.remove("is-hidden");
    });
  }, 1200);
}

function openWhatsApp(message) {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  feedback.textContent = "Membuka WhatsApp...";
  window.location.href = url;
}

heartButton.addEventListener("click", () => {
  if (introFinished) {
    return;
  }

  captures += 1;
  updateScore();
  updateGameMessage();

  if (captures >= targetCaptures) {
    revealInvite();
    return;
  }

  placeHeart();
});

skipIntroButton.addEventListener("click", () => {
  gameMessage.textContent = "Baik, kita langsung ke pertanyaan utamanya ya.";
  introCard.classList.add("is-hidden");

  window.setTimeout(() => {
    introCard.hidden = true;
    inviteCard.hidden = false;
    window.requestAnimationFrame(() => {
      inviteCard.classList.remove("is-hidden");
    });
  }, 320);
  introFinished = true;
  heartButton.disabled = true;
  skipIntroButton.disabled = true;
});

yesButton.addEventListener("click", () => {
  openWhatsApp(yesTemplate);
});

noButton.addEventListener("click", () => {
  openWhatsApp(noTemplate);
});

updateScore();
updateGameMessage();
window.requestAnimationFrame(placeHeart);
window.addEventListener("resize", () => {
  if (!introFinished) {
    placeHeart();
  }
});