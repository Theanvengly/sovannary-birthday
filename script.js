const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const particles = document.getElementById("particles");
const openGift = document.getElementById("openGift");
const moreLove = document.getElementById("moreLove");
const finalMessage = document.getElementById("finalMessage");
const replay = document.getElementById("replay");

const symbols = ["♡", "✦", "✧", "♥", "✿"];

function floatDecorations(count = 22) {
  for (let i = 0; i < count; i++) {
    const item = document.createElement("span");
    item.className = "particle";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.fontSize = `${12 + Math.random() * 19}px`;
    item.style.animationDuration = `${7 + Math.random() * 8}s`;
    item.style.animationDelay = `${Math.random() * 4}s`;
    particles.appendChild(item);
    setTimeout(() => item.remove(), 16000);
  }
}

function celebrate() {
  const pieces = ["✦", "♥", "♡", "✿", "✧"];
  for (let i = 0; i < 55; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.color = ["#e8caff", "#f6c8ef", "#c7a0ff", "#fff0ff"][Math.floor(Math.random() * 4)];
    bit.style.fontSize = `${12 + Math.random() * 18}px`;
    bit.style.animationDelay = `${Math.random() * 1.2}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 5000);
  }
}

openGift.addEventListener("click", () => {
  intro.classList.add("hidden");
  surprise.classList.remove("hidden");
  floatDecorations(35);
  celebrate();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

moreLove.addEventListener("click", () => {
  finalMessage.classList.remove("hidden");
  moreLove.textContent = "A little happiness, just for you 💜";
  moreLove.disabled = true;
  celebrate();
});

replay.addEventListener("click", () => {
  surprise.classList.add("hidden");
  intro.classList.remove("hidden");
  finalMessage.classList.add("hidden");
  moreLove.disabled = false;
  moreLove.textContent = "One more little surprise ✨";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

floatDecorations(18);
setInterval(() => floatDecorations(5), 4500);
