
// ==================================
// SCREEN NAVIGATION
// ==================================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.getElementById("openSurpriseBtn").addEventListener("click", () => {
    showScreen("galleryScreen");
});

document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.next);
    });
});

document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.back);
    });
});


// ==================================
// FLOATING HEARTS AND BUTTERFLIES
// ==================================

const decorations = document.getElementById("decorations");

const decorationItems = ["💜", "💕", "🦋", "✨", "💗", "🌸"];

function createDecoration() {
    const item = document.createElement("span");

    item.className = "decoration";
    item.textContent = decorationItems[
        Math.floor(Math.random() * decorationItems.length)
    ];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (15 + Math.random() * 20) + "px";

    const duration = 6 + Math.random() * 7;
    item.style.animationDuration = duration + "s";

    decorations.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, duration * 1000);
}

setInterval(createDecoration, 500);


// ==================================
// PHOTO GALLERY - SEE MORE
// ==================================

const seeMoreBtn = document.getElementById("seeMoreBtn");

seeMoreBtn.addEventListener("click", () => {
    const extraPhotos = document.querySelectorAll(".extra-photo");

    extraPhotos.forEach((photo, index) => {
        setTimeout(() => {
            photo.classList.add("show");
        }, index * 180);
    });

    seeMoreBtn.textContent = "You've seen all 8 photos 💜";
    seeMoreBtn.disabled = true;
});


// ==================================
// PHOTO LIGHTBOX
// ==================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".polaroid img").forEach(photo => {
    photo.addEventListener("click", () => {
        lightboxImage.src = photo.src;
        lightbox.classList.add("active");
    });
});

document.getElementById("closeLightbox").addEventListener("click", () => {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
    }
});


// ==================================
// BIRTHDAY LETTER TYPING ANIMATION
// ==================================

const openLetterBtn = document.getElementById("openLetterBtn");
const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");

const birthdayLetter = `Dear Sovannary 💜,
Happy Birthday!
I hope your birthday is filled with happiness, laughter, and beautiful little surprises. May every new day bring you something to smile about. May you find courage in difficult moments, peace in your heart, and happiness in the little things. You deserve kindness, success, and all the wonderful opportunities life can bring. Keep being your lovely self. Never stop dreaming, growing, and shining. Happy Birthday, Sovannary! 💜 With warm wishes, Someone who wishes you the best. ♡
Wishing you all the best today and always. 🌷
With best wishes,
💜`;

let typingStarted = false;
let typingTimer;

function typeLetter() {
    if (typingStarted) return;

    typingStarted = true;
    envelope.classList.add("open");
    openLetterBtn.textContent = "Your Letter Is Open 💜";

    let index = 0;
    letterText.textContent = "";

    function typeNextCharacter() {
        if (index < birthdayLetter.length) {
            letterText.textContent += birthdayLetter.charAt(index);
            index++;
            typingTimer = setTimeout(typeNextCharacter, 35);
        }
    }

    setTimeout(typeNextCharacter, 700);
}

openLetterBtn.addEventListener("click", typeLetter);


// ==================================
// 3D LILY GIFT BOX ANIMATION
// ==================================

const giftBox = document.getElementById("giftBox");
const lilyFlower = document.getElementById("lilyFlower");
const openGiftButton = document.getElementById("openGiftButton");
const giftNextButton = document.getElementById("giftNextButton");
const giftHint = document.getElementById("giftHint");

let giftHasOpened = false;

openGiftButton.addEventListener("click", () => {
    if (giftHasOpened) return;

    giftHasOpened = true;
    giftBox.classList.add("open");

    // Let the box begin opening before the lily appears.
    setTimeout(() => {
        lilyFlower.classList.add("bloom");
    }, 450);

    setTimeout(() => {
        giftHint.textContent = "A beautiful lily, just for you! 🤍";
        openGiftButton.textContent = "Your Gift Is Opened 💜";
        giftNextButton.disabled = false;
    }, 1800);
});


// ==================================
// CONFETTI EFFECT
// ==================================

function launchConfetti() {
    const confettiItems = ["💜", "✨", "💕", "🎉", "🌸", "🎊"];

    for (let i = 0; i < 65; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";
        piece.textContent = confettiItems[
            Math.floor(Math.random() * confettiItems.length)
        ];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.fontSize = (12 + Math.random() * 18) + "px";
        piece.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}


// ==================================
// BLOW THE CANDLE
// ==================================

const blowCandleBtn = document.getElementById("blowCandleBtn");
const flame = document.getElementById("flame");
const candleMessage = document.getElementById("candleMessage");

let candleBlown = false;

blowCandleBtn.addEventListener("click", () => {
    if (candleBlown) return;

    candleBlown = true;

    flame.classList.add("off");

    candleMessage.textContent =
        "Your wish has been sent to the universe! ✨💜";

    blowCandleBtn.textContent = "Wish Made! 💜";

    launchConfetti();
});


// ==================================
// FINAL SURPRISE
// ==================================

const lastSurpriseBtn = document.getElementById("lastSurpriseBtn");
const lastMessage = document.getElementById("lastMessage");

lastSurpriseBtn.addEventListener("click", () => {
    lastMessage.classList.remove("hidden");

    lastSurpriseBtn.textContent = "Surprise Revealed! 💜";

    launchConfetti();
});


// ==================================
// REPLAY WEBSITE
// ==================================

document.getElementById("replayBtn").addEventListener("click", () => {

    // Reset photo gallery
    document.querySelectorAll(".extra-photo").forEach(photo => {
        photo.classList.remove("show");
    });

    seeMoreBtn.disabled = false;
    seeMoreBtn.textContent = "See More Photos ✨";

    // Reset letter
    clearTimeout(typingTimer);

    typingStarted = false;
    envelope.classList.remove("open");
    letterText.textContent = "";
    openLetterBtn.textContent = "Open Your Letter 💌";

    // Reset candle
    candleBlown = false;
    flame.classList.remove("off");

    candleMessage.textContent =
        "Tap the button to blow out your candle! ✨";

    blowCandleBtn.textContent = "Blow the Candle 🕯️";

    // Reset final surprise
    lastMessage.classList.add("hidden");
    lastSurpriseBtn.textContent = "One Last Surprise 💜";

    // Close photo lightbox
    lightbox.classList.remove("active");
    lightboxImage.src = "";

    // Reset Lily gift box animation
    giftHasOpened = false;
    giftBox.classList.remove("open");
    lilyFlower.classList.remove("bloom");
    openGiftButton.textContent = "Open My Gift 🎁";
    giftHint.textContent = "Tap the button to open your gift 🎁";
    giftNextButton.disabled = true;

    // Return to welcome screen
    showScreen("welcomeScreen");

});


// ==================================
// BACKGROUND MUSIC
// ==================================

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

bgMusic.volume = 0.35;

musicToggle.addEventListener("click", async () => {
    if (bgMusic.paused) {
        try {
            await bgMusic.play();

            musicToggle.textContent = "🎵 Music On";
            musicToggle.classList.add("playing");

        } catch (error) {
            musicToggle.textContent = "Tap to Play 🎵";
        }

    } else {
        bgMusic.pause();

        musicToggle.textContent = "🎵 Play Music";
        musicToggle.classList.remove("playing");
    }
});
