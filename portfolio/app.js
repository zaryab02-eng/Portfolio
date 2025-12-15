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
// FULL POST MODAL FUNCTIONALITY
// ============================================

// Post data - Add your own captions here
const postData = {
  0: {
    caption:
      "Apple Website Clone 🍎\n\nBuilt with HTML, CSS & JavaScript. Smooth animations and responsive design. Check out my portfolio for more projects!\n\n#webdevelopment #frontend #apple #coding",
    likes: 245,
    comments: 12,
    timeAgo: "2 days ago",
  },
  1: {
    caption:
      "Age Calculator App 🎂\n\nSimple yet powerful age calculator. Calculate your exact age in years, months, and days!\n\n#javascript #webdev #calculator",
    likes: 189,
    comments: 8,
    timeAgo: "5 days ago",
  },
  2: {
    caption:
      "Task Management System 📝\n\nFull-featured task manager with drag & drop, priorities, and deadlines. Built with React!\n\n#react #productivity #taskmanager",
    likes: 156,
    comments: 15,
    timeAgo: "1 week ago",
  },
};

// Create modal dynamically
const createModal = () => {
  const modal = document.createElement("div");
  modal.id = "postModal";
  modal.className = "fixed inset-0 bg-black z-[100] hidden flex-col";
  modal.innerHTML = `
    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
      <button id="closeModal" class="text-white">
        <i class="fas fa-arrow-left text-xl"></i>
      </button>
      <span class="font-semibold text-white">Post</span>
      <div class="w-6"></div>
    </div>

    <!-- Scrollable Content -->
    <div class="flex-1 overflow-y-auto hide-scrollbar">
      <!-- Post Image -->
      <div class="w-full bg-black flex items-center justify-center" style="max-height: 60vh;">
        <img id="modalImage" src="" alt="Post" class="w-full h-full object-contain" />
      </div>

      <!-- Post Info Section -->
      <div class="px-4 py-3">
        <!-- Action Buttons -->
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-4">
            <button class="like-btn" id="likeBtn">
              <i class="far fa-heart text-2xl"></i>
            </button>
            <button>
              <i class="far fa-comment text-2xl"></i>
            </button>
            <button>
              <i class="far fa-paper-plane text-2xl"></i>
            </button>
          </div>
          <button id="saveBtn">
            <i class="far fa-bookmark text-2xl"></i>
          </button>
        </div>

        <!-- Likes Count -->
        <div class="font-semibold text-sm mb-2" id="likesCount">245 likes</div>

        <!-- Caption -->
        <div class="text-sm mb-3">
          <span class="font-semibold">zaryab.x2</span>
          <span id="captionText" class="ml-1"></span>
          <button id="moreBtn" class="text-gray-400 ml-1 hidden">more</button>
        </div>

        <!-- View Comments -->
        <button class="text-gray-400 text-sm mb-3" id="viewCommentsBtn">
          View all <span id="commentsCount">12</span> comments
        </button>

        <!-- Time -->
        <div class="text-xs text-gray-400 uppercase" id="timeAgo">2 days ago</div>
      </div>
    </div>

    <!-- Comment Input (Fixed at Bottom) -->
    <div class="border-t border-zinc-800 px-4 py-3 flex items-center gap-3">
      <img src="dp.webp" alt="Your profile" class="w-8 h-8 rounded-full object-cover" />
      <input 
        type="text" 
        placeholder="Add a comment..." 
        class="flex-1 bg-transparent text-white text-sm outline-none"
        id="commentInput"
      />
      <button class="text-blue-500 font-semibold text-sm" id="postCommentBtn">Post</button>
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
};

const postModal = createModal();
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const captionText = document.getElementById("captionText");
const moreBtn = document.getElementById("moreBtn");
const likesCount = document.getElementById("likesCount");
const commentsCount = document.getElementById("commentsCount");
const timeAgo = document.getElementById("timeAgo");
const likeBtn = document.getElementById("likeBtn");
const saveBtn = document.getElementById("saveBtn");
const posts = document.querySelectorAll(".post-item");

// Function to check if device is mobile/tablet
const isMobileOrTablet = () => {
  return window.innerWidth <= 1024;
};

// Truncate caption
const truncateCaption = (text, maxLength = 100) => {
  if (text.length <= maxLength) {
    moreBtn.classList.add("hidden");
    return text;
  }
  moreBtn.classList.remove("hidden");
  return text.substring(0, maxLength) + "...";
};

let isExpanded = false;
let currentPostData = null;

// Expand/collapse caption
moreBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;
  if (isExpanded) {
    captionText.textContent = currentPostData.caption;
    moreBtn.textContent = "less";
  } else {
    captionText.textContent = truncateCaption(currentPostData.caption);
    moreBtn.textContent = "more";
  }
});

// Like functionality
let isLiked = false;
likeBtn.addEventListener("click", () => {
  isLiked = !isLiked;
  const icon = likeBtn.querySelector("i");

  if (isLiked) {
    icon.classList.remove("far");
    icon.classList.add("fas", "text-red-500");
    likeBtn.classList.add("animate-heart");
    currentPostData.likes++;
  } else {
    icon.classList.remove("fas", "text-red-500");
    icon.classList.add("far");
    currentPostData.likes--;
  }

  likesCount.textContent = `${currentPostData.likes.toLocaleString()} likes`;
  setTimeout(() => likeBtn.classList.remove("animate-heart"), 300);
});

// Save functionality
let isSaved = false;
saveBtn.addEventListener("click", () => {
  isSaved = !isSaved;
  const icon = saveBtn.querySelector("i");

  if (isSaved) {
    icon.classList.remove("far");
    icon.classList.add("fas");
  } else {
    icon.classList.remove("fas");
    icon.classList.add("far");
  }
});

// Open modal when post is clicked (only on mobile/tablet)
posts.forEach((post, index) => {
  post.addEventListener("click", (e) => {
    if (!isMobileOrTablet()) return;

    const img = post.querySelector(".post-img");
    if (img && img.src) {
      // Get post data
      currentPostData = postData[index] || {
        caption: "No caption available",
        likes: 0,
        comments: 0,
        timeAgo: "just now",
      };

      // Set modal content
      modalImage.src = img.src;
      captionText.textContent = truncateCaption(currentPostData.caption);
      likesCount.textContent = `${currentPostData.likes.toLocaleString()} likes`;
      commentsCount.textContent = currentPostData.comments;
      timeAgo.textContent = currentPostData.timeAgo.toUpperCase();

      // Reset states
      isExpanded = false;
      isLiked = false;
      isSaved = false;
      likeBtn.querySelector("i").classList.remove("fas", "text-red-500");
      likeBtn.querySelector("i").classList.add("far");
      saveBtn.querySelector("i").classList.remove("fas");
      saveBtn.querySelector("i").classList.add("far");

      // Show modal
      postModal.classList.remove("hidden");
      postModal.classList.add("flex");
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

// Add heart animation style
const style = document.createElement("style");
style.textContent = `
  @keyframes heartBeat {
    0%, 100% { transform: scale(1); }
    25% { transform: scale(1.3); }
    50% { transform: scale(1.1); }
  }
  .animate-heart {
    animation: heartBeat 0.3s ease;
  }
  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);
