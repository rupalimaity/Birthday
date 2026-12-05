// Birthday countdown: India Standard Time (UTC+05:30), 6 December 2026.
const birthday = new Date("2026-12-06T00:00:00+05:30").getTime();
const $ = (id) => document.getElementById(id);

function updateCountdown() {
  const now = Date.now();
  let distance = birthday - now;
  if (distance <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";
    $("countdownMessage").textContent = "It's your day, Shiva! Happy Birthday, baby! ❤️";
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Music starts only after he taps the music button (browsers block autoplay).
// const music = $("birthdayMusic");
// $("musicToggle").addEventListener("click", async () => {
//   const button = $("musicToggle");
//   if (music.paused) {
//     try {
//       await music.play();
//       button.innerHTML = "♫ <span>Pause music</span>";
//     } catch {
//       button.innerHTML = "♫ <span>Add music file</span>";
//       alert("Add your MP3 as music/romantic.mp3, then tap again.");
//     }
//   } else {
//     music.pause();
//     button.innerHTML = "♫ <span>Play music</span>";
//   }
// });
document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicToggle");

    button.addEventListener("click", async () => {

        try {
            if (music.paused) {
                await music.play();
                button.innerHTML = "♫ Pause music";
            } else {
                music.pause();
                button.innerHTML = "♫ Play music";
            }

        } catch (error) {
            console.log("Music error:", error);
            alert("Unable to play music!");
        }

    });

});
// Open the letter.
$("openLetter").addEventListener("click", () => {
  $("letterCard").classList.toggle("hidden");
  $("openLetter").querySelector(".envelope-hint").textContent =
    $("letterCard").classList.contains("hidden") ? "Tap to open" : "Your letter is open ♡";
  if (!$("letterCard").classList.contains("hidden")) {
    $("letterCard").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

// Birthday cake candles
const candles = document.querySelectorAll(".candle");

candles.forEach((candle) => {
  candle.addEventListener("click", () => {
    candle.classList.add("out");

    const allBlownOut = [...candles].every(
      (item) => item.classList.contains("out")
    );

    if (allBlownOut) {
      document.getElementById("wishMessage").textContent =
        "Wish sent to the universe! May it all come true, Shiva! ❤️";

      burstConfetti();
    }
  });
});

// Light candles again
document.getElementById("relight").addEventListener("click", () => {
  candles.forEach((candle) => candle.classList.remove("out"));

  document.getElementById("wishMessage").textContent =
    "Close your eyes and make a wish ✨";
});

// Secret message and confetti.
$("secretButton").addEventListener("click", () => {
  $("secretCard").classList.remove("hidden");
  $("secretButton").textContent = "Your secret is unlocked ♡";
  burstConfetti();
  $("secretCard").scrollIntoView({ behavior: "smooth", block: "center" });
});

function burstConfetti() {
  const layer = $("confettiLayer");
  const symbols = ["♥", "✦", "♡", "✧"];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * 0.8 + "s";
    piece.style.color = ["#f4b9d5", "#c9b5f0", "#f8d9a5", "#ffffff"][i % 4];
    piece.style.fontSize = (10 + Math.random() * 12) + "px";
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4200);
  }
}

// Decorative stars and floating hearts.
const stars = document.querySelector(".stars");
for (let i = 0; i < 90; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  stars.appendChild(star);
}
function addFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = Math.random() > 0.5 ? "♡" : "✦";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 18) + "px";
  heart.style.animationDuration = (9 + Math.random() * 8) + "s";
  document.querySelector(".floating-hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 18000);
}
setInterval(addFloatingHeart, 1300);