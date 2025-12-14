// Music Player Functionality
const musicPlayer = document.getElementById("musicPlayer");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const musicWave = document.getElementById("musicWave");
const waveBars = musicWave.querySelectorAll(".wave-bar");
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
    audioPlayer.play();
  } else {
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
    waveBars.forEach((bar) => {
      bar.classList.add("paused");
      bar.classList.remove("playing");
    });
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

// Check saved theme - DON'T USE localStorage in artifacts
// Using in-memory storage instead
let currentTheme = "dark";

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");

  if (isLight) {
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
    currentTheme = "light";
  } else {
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
    currentTheme = "dark";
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

// Create modal dynamically
const createModal = () => {
  const modal = document.createElement("div");
  modal.id = "postModal";
  modal.className =
    "fixed inset-0 bg-black bg-opacity-95 z-[100] hidden items-center justify-center";
  modal.innerHTML = `
    <button id="closeModal" class="absolute top-4 right-4 text-white text-3xl z-[101] w-10 h-10 flex items-center justify-center hover:bg-white hover:bg-opacity-10 rounded-full transition">
      <i class="fas fa-times"></i>
    </button>
    <div class="relative w-full h-full flex items-center justify-center p-4">
      <img id="modalImage" src="" alt="Post" class="max-w-full max-h-full object-contain" />
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
};

const postModal = createModal();
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const posts = document.querySelectorAll(".post-item");

// Function to check if device is mobile/tablet
const isMobileOrTablet = () => {
  return window.innerWidth <= 1024; // 1024px is typical tablet breakpoint
};

// Open modal when post is clicked (only on mobile/tablet)
posts.forEach((post) => {
  post.addEventListener("click", (e) => {
    // Only work on mobile/tablet
    if (!isMobileOrTablet()) return;

    const img = post.querySelector(".post-img");
    if (img && img.src) {
      modalImage.src = img.src;
      postModal.classList.remove("hidden");
      postModal.classList.add("flex");
      // Prevent scrolling when modal is open
      document.body.style.overflow = "hidden";
    }
  });
});

// Close modal
const closeModalFunc = () => {
  postModal.classList.add("hidden");
  postModal.classList.remove("flex");
  document.body.style.overflow = "auto";
};

closeModal.addEventListener("click", closeModalFunc);

// Close modal when clicking outside image
postModal.addEventListener("click", (e) => {
  if (e.target === postModal) {
    closeModalFunc();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !postModal.classList.contains("hidden")) {
    closeModalFunc();
  }
});
