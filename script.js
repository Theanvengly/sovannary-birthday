
// =====================================
// SOVANNARY'S MAGICAL BIRTHDAY WEBSITE
// =====================================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 1. WELCOME
document.getElementById("startBtn").addEventListener("click", () => {
  showScreen("gallery");
});

// 2. PHOTO GALLERY
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".polaroid").forEach(card => {
  card.addEventListener("click", () => {
    const photo = card.dataset.photo;
    lightboxImage.src = photo;
    lightbox.classList.add("show");
  });
});

function closePhoto() {
  lightbox.classList.remove("show");
  lightboxImage.src = "";
}

document.getElementById("closeLightbox").addEventListener("click", closePhoto);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closePhoto();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePhoto();
});

document.getElementById("letterBtn").addEventListener("click", () => {
  showScreen("letter");
});

// 3. LETTER TYPING ANIMATION

const birthdayLetter = `I hope your birthday is filled with happiness, laughter, and beautiful little surprises.

May every new day bring you something to smile about. May you find courage in difficult moments, peace in your heart, and happiness in the little things.

You deserve kindness, success, and all the wonderful opportunities life can bring.

Keep being your lovely self. Never stop dreaming, growing, and shining.

Happy Birthday, Sovannary! 💜

With warm wishes,
Someone who wishes you the best. ♡`;

const typedMessage = document.getElementById("typedMessage");
const envelope = document.getElementById("envelope");
const openLetterBtn = document.getElementById("openLetterBtn");
const cakeBtn = document.getElementById("cakeBtn");

let typingStarted = false;
let typingTimer;

openLetterBtn.addEventListener("click", () => {
  if (typingStarted) return;

  typingStarted = true;
  envelope.classList.add("open");
  openLetterBtn.textContent = "Opening your letter... 💌";

  const characters = Array.from(birthdayLetter);
  let index = 0;

  function typeNextCharacter() {
    if (index < characters.length) {
      typedMessage.textContent += characters[index];
      index++;
      typingTimer = setTimeout(typeNextCharacter, 38);
    } else {
      openLetterBtn.classList.add("hidden");
      cakeBtn.classList.remove("hidden");
    }
  }

  setTimeout(typeNextCharacter, 850);
});

cakeBtn.addEventListener("click", () => {
  showScreen("celebration");
});

// 4. BIRTHDAY CELEBRATION

function createConfetti(amount = 100) {
  const effects = document.getElementById("effects");
  const colors = [
    "#c9a4e9",
    "#f5c6e6",
    "#fff0a8",
    "#ad91dc",
    "#ffffff",
    "#e9b8d8"
  ];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[
      Math.floor(Math.random() * colors.length)
    ];
    piece.style.animationDelay = Math.random() * 1.2 + "s";
    piece.style.animationDuration = 2.5 + Math.random() * 2 + "s";

    effects.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}

function createFireworks() {
  const effects = document.getElementById("effects");
  const symbols = ["✨", "💜", "🎆", "🌟", "💗"];

  for (let i = 0; i < 18; i++) {
    const firework = document.createElement("span");
    firework.className = "firework";
    firework.textContent = symbols[
      Math.floor(Math.random() * symbols.length)
    ];

    firework.style.left = Math.random() * 90 + 5 + "%";
    firework.style.top = Math.random() * 65 + 10 + "%";
    firework.style.animationDelay = Math.random() * 1.2 + "s";

    effects.appendChild(firework);

    setTimeout(() => firework.remove(), 2500);
  }
}

document.getElementById("wishBtn").addEventListener("click", () => {
  const flames = document.querySelectorAll(".flame");

  // Blow out all the candles
  flames.forEach((flame, index) => {
    setTimeout(() => flame.classList.add("out"), index * 250);
  });

  document.getElementById("wishText").textContent =
    "Your wish has been sent into the universe! 💜";

  document.getElementById("wishBtn").disabled = true;
  document.getElementById("wishBtn").textContent = "Wish made! ✨";

  createConfetti(140);
  createFireworks();

  setTimeout(() => {
    document.getElementById("finalBtn").classList.remove("hidden");
  }, 1500);
});

document.getElementById("finalBtn").addEventListener("click", () => {
  showScreen("final");
  createConfetti(70);
});

// 5. FINAL SURPRISE

document.getElementById("lastSurpriseBtn").addEventListener("click", () => {
  const message = document.getElementById("lastMessage");

  message.classList.remove("hidden");
  document.getElementById("lastSurpriseBtn").textContent =
    "A little magic for you 💜";

  createConfetti(120);
  createFireworks();
});

// REPLAY THE WHOLE EXPERIENCE

document.getElementById("replayBtn").addEventListener("click", () => {
  // Reset letter
  clearTimeout(typingTimer);
  typingStarted = false;
  typedMessage.textContent = "";
  envelope.classList.remove("open");

  openLetterBtn.classList.remove("hidden");
  openLetterBtn.textContent = "Open your letter 💜";
  cakeBtn.classList.add("hidden");

  // Reset candles
  document.querySelectorAll(".flame").forEach(flame => {
    flame.classList.remove("out");
  });

  // Reset birthday wish
  document.getElementById("wishText").textContent =
    "Close your eyes and make a little wish.";

  document.getElementById("wishBtn").disabled = false;
  document.getElementById("wishBtn").textContent = "Make a Wish ✨";

  // Reset final screen
  document.getElementById("finalBtn").classList.add("hidden");
  document.getElementById("lastMessage").classList.add("hidden");
  document.getElementById("lastSurpriseBtn").textContent =
    "One Last Surprise 💜";

  showScreen("welcome");
});

// BACK BUTTONS

document.querySelectorAll(".back-btn[data-back]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.back);
  });
});
