// ================================
// EASY SETTINGS — EDIT THIS PART
// ================================
const SECRET_PASSWORD = "2807"; // Example: 17 August = 1708
const GIRLFRIEND_NAME = "Nursyuhadah";
const YOUR_NAME = "Afiq Aizhad";
// ================================

let enteredPin = "";
const lockScreen = document.getElementById("lock-screen");
const envelopeScreen = document.getElementById("envelope-screen");
const mainSite = document.getElementById("main-site");
const dots = [...document.querySelectorAll("#pin-dots span")];
const modal = document.getElementById("wrong-modal");
const audio = document.getElementById("bg-music");

function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredPin.length);
  });
}

function checkPin() {
  if (enteredPin.length !== 4) return;

  setTimeout(() => {
    if (enteredPin === SECRET_PASSWORD) {
      lockScreen.classList.remove("active");
      envelopeScreen.classList.add("active");
    } else {
      modal.classList.add("show");
      document.getElementById("lock-message").textContent = "That date does not look right…";
      enteredPin = "";
      updateDots();
    }
  }, 250);
}

document.querySelectorAll(".keypad button").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.key;

    if (key === "clear") {
      enteredPin = "";
    } else if (key === "back") {
      enteredPin = enteredPin.slice(0, -1);
    } else if (enteredPin.length < 4) {
      enteredPin += key;
    }

    updateDots();
    checkPin();
  });
});

document.getElementById("try-again").addEventListener("click", () => {
  modal.classList.remove("show");
  document.getElementById("lock-message").textContent = "";
});

document.getElementById("wax-seal").addEventListener("click", () => {
  const envelope = document.getElementById("envelope");
  envelope.classList.add("open");

  setTimeout(() => {
    envelopeScreen.classList.remove("active");
    mainSite.classList.add("active");
    window.scrollTo(0, 0);
  }, 1500);
});

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

async function toggleMusic() {
  const button = document.getElementById("music-toggle");
  const playButton = document.getElementById("main-play");

  try {
    if (audio.paused) {
      await audio.play();
      button.textContent = "❚❚ Pause music";
      playButton.textContent = "❚❚";
    } else {
      audio.pause();
      button.textContent = "♫ Play music";
      playButton.textContent = "▶";
    }
  } catch (error) {
    alert("Add your MP3 file inside assets/song.mp3 first.");
  }
}

document.getElementById("music-toggle").addEventListener("click", toggleMusic);
document.getElementById("main-play").addEventListener("click", toggleMusic);

document.querySelectorAll(".song").forEach(song => {
  song.addEventListener("click", () => {
    document.querySelectorAll(".song").forEach(item => item.classList.remove("active"));
    song.classList.add("active");
    document.getElementById("song-title").textContent = song.dataset.title;
    document.getElementById("song-artist").textContent = song.dataset.artist;
  });
});

function celebrate() {
  const finalMessage = document.getElementById("final-message");
  finalMessage.textContent = "You just made me the happiest person ♡";

  for (let i = 0; i < 28; i++) {
    const heart = document.createElement("span");
    heart.textContent = "♡";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.zIndex = "999";
    heart.style.fontSize = (16 + Math.random() * 26) + "px";
    heart.style.color = "white";
    heart.style.pointerEvents = "none";
    heart.style.transition = "transform 2.4s ease-out, opacity 2.4s";
    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${70 + Math.random() * 40}vh) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 2600);
  }
}

document.getElementById("yes-btn").addEventListener("click", celebrate);
document.getElementById("of-course-btn").addEventListener("click", celebrate);

// Automatically replace simple placeholder text.
document.title = `A Birthday Surprise For ${GIRLFRIEND_NAME}`;
document.querySelector(".signature span").textContent = YOUR_NAME;
