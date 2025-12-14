// Music Player Functionality
const musicPlayer = document.getElementById("musicPlayer");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const musicWave = document.getElementById("musicWave");
const waveBars = musicWave.querySelectorAll(".wave-bar");

// 🎵 ADD YOUR AUDIO: Uncomment this line and add your song URL
const audioPlayer = document.getElementById("audioPlayer");

let isPlaying = false;

musicPlayer.addEventListener("click", () => {
  isPlaying = !isPlaying;

  if (isPlaying) {
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
    waveBars.forEach((bar) => {
      bar.classList.remove("paused");
      bar.classList.add("playing");
    });

    // 🎵 Uncomment to play your audio
    audioPlayer.play();
  } else {
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
    waveBars.forEach((bar) => {
      bar.classList.add("paused");
      bar.classList.remove("playing");
    });

    // 🎵 Uncomment to pause your audio
    audioPlayer.pause();
  }
});

// Tab Switching
const tabs = document.querySelectorAll(".flex-1.py-3");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("tab-active", "text-white"));
    tabs.forEach((t) => t.classList.add("text-gray-500"));
    tab.classList.add("tab-active", "text-white");
    tab.classList.remove("text-gray-500");
  });
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const sunIcon = document.getElementById("sunIcon");
const moonIcon = document.getElementById("moonIcon");

// Check saved theme
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") {
  body.classList.add("light-mode");
  sunIcon.classList.add("hidden");
  moonIcon.classList.remove("hidden");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");

  if (isLight) {
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
    localStorage.setItem("theme", "light");
  } else {
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
    localStorage.setItem("theme", "dark");
  }
});

// Interactive Highlights
const highlights = document.querySelectorAll(".story-ring");
highlights.forEach((highlight) => {
  highlight.addEventListener("click", () => {
    alert("Highlight clicked! Add your highlight viewer here");
  });
});

// ============================================
// POST MODAL FUNCTIONALITY
// ============================================

const postModal = document.getElementById("postModal");
const closeModal = document.getElementById("closeModal");
const posts = document.querySelectorAll(".post-item"); // ✅ ONLY ONE D
