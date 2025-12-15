// Prevent pull-to-refresh globally
document.body.style.overscrollBehavior = "none";
let lastTouchY = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    lastTouchY = e.touches[0].clientY;
  },
  { passive: true }
);

document.addEventListener(
  "touchmove",
  (e) => {
    const touchY = e.touches[0].clientY;
    const touchYDelta = touchY - lastTouchY;
    lastTouchY = touchY;

    // If scrolled to top and trying to scroll up, prevent
    if (window.scrollY === 0 && touchYDelta > 0) {
      e.preventDefault();
    }
  },
  { passive: false }
);

// Post data - Edit your captions here
const postData = {
  0: {
    caption:
      "Apple Website Clone 🍎\n\nBuilt with HTML, CSS & JavaScript. Smooth animations and responsive design. Check out my portfolio for more projects!\n\n#webdevelopment #frontend #apple #coding",
    likes: 245,
    comments: 12,
    timeAgo: "August 11, 2024",
  },
  1: {
    caption:
      "Age Calculator App 🎂\n\nSimple yet powerful age calculator. Calculate your exact age in years, months, and days!\n\n#javascript #webdev #calculator",
    likes: 189,
    comments: 8,
    timeAgo: "August 5, 2024",
  },
  2: {
    caption:
      "Task Management System 📝\n\nFull-featured task manager with drag & drop, priorities, and deadlines. Built with React!\n\n#react #productivity #taskmanager",
    likes: 156,
    comments: 15,
    timeAgo: "July 28, 2024",
  },
};

// Music Player
const musicPlayer = document.getElementById("musicPlayer");
if (musicPlayer) {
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
}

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

// Check device type
const isMobile = () => window.innerWidth <= 1024;

// Truncate caption
const truncate = (text, len = 100) =>
  text.length > len ? text.substring(0, len) + "..." : text;

// ============= MOBILE MODAL =============
const createMobileModal = () => {
  const m = document.createElement("div");
  m.id = "mobileModal";
  m.className = "fixed inset-0 bg-black z-[100] hidden flex-col";
  m.innerHTML = `
    <div class="flex items-center justify-between px-4 py-3 border-b border-zinc-800 flex-shrink-0">
      <button id="closeMobile"><i class="fas fa-arrow-left text-xl"></i></button>
      <span class="font-semibold">Posts</span>
      <div class="w-6"></div>
    </div>
    <div class="flex-1 overflow-y-auto hide-scrollbar snap-y snap-mandatory" id="mobileScrollContainer">
      <!-- Posts will be dynamically inserted here -->
    </div>
  `;
  document.body.appendChild(m);
  return m;
};

// ============= DESKTOP MODAL =============
const createDesktopModal = () => {
  const m = document.createElement("div");
  m.id = "desktopModal";
  m.className =
    "fixed inset-0 bg-black bg-opacity-95 z-[100] hidden lg:flex items-center justify-center";
  m.innerHTML = `
    <button id="closeDesktop" class="absolute top-4 right-4 text-white text-3xl w-10 h-10 flex items-center justify-center hover:bg-white hover:bg-opacity-10 rounded-full transition z-10">
      <i class="fas fa-times"></i>
    </button>
    <button id="prevPost" class="absolute left-4 top-1/2 -translate-y-1/2 text-white text-2xl w-10 h-10 flex items-center justify-center hover:bg-white hover:bg-opacity-10 rounded-full transition z-10">
      <i class="fas fa-chevron-left"></i>
    </button>
    <button id="nextPost" class="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl w-10 h-10 flex items-center justify-center hover:bg-white hover:bg-opacity-10 rounded-full transition z-10" style="right: 4rem;">
      <i class="fas fa-chevron-right"></i>
    </button>
    
    <div class="flex bg-black" style="max-width:1200px;max-height:90vh;width:90vw;height:90vh;">
      <!-- Left Side - Image -->
      <div class="flex-1 bg-black flex items-center justify-center">
        <img id="dImg" src="" class="max-w-full max-h-full object-contain"/>
      </div>
      
      <!-- Right Side - Comments & Details -->
      <div class="w-[500px] bg-black border-l border-zinc-800 flex flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-zinc-800">
          <div class="flex items-center gap-3">
            <img src="dp.webp" class="w-8 h-8 rounded-full object-cover"/>
            <span class="font-semibold text-sm">zaryab.x2</span>
          </div>
          <button><i class="fas fa-ellipsis-h"></i></button>
        </div>
        
        <!-- Comments Section (Scrollable) -->
        <div class="flex-1 overflow-y-auto p-4 hide-scrollbar" id="dComments">
          <!-- Caption as first comment -->
          <div class="flex gap-3 mb-4">
            <img src="dp.webp" class="w-8 h-8 rounded-full object-cover flex-shrink-0"/>
            <div class="flex-1">
              <div class="text-sm">
                <span class="font-semibold">zaryab.x2</span>
                <span id="dCaption" class="ml-1"></span>
              </div>
              <div class="text-xs text-gray-400 mt-1" id="dTime">2 DAYS AGO</div>
            </div>
          </div>
          
          <!-- No comments placeholder -->
          <div class="text-center text-gray-400 py-12">
            <div class="text-xl font-semibold mb-2">No comments yet.</div>
            <div class="text-sm">Start the conversation.</div>
          </div>
        </div>
        
        <!-- Actions & Comment Input (Fixed at bottom) -->
        <div class="border-t border-zinc-800">
          <div class="p-4 pb-2">
            <div class="flex items-center justify-between mb-2">
              <div class="flex gap-4">
                <button id="dLike"><i class="far fa-heart text-2xl"></i></button>
                <button><i class="far fa-comment text-2xl"></i></button>
                <button><i class="far fa-paper-plane text-2xl"></i></button>
              </div>
              <button id="dSave"><i class="far fa-bookmark text-2xl"></i></button>
            </div>
            <div class="font-semibold text-sm mb-1" id="dLikes">245 likes</div>
            <div class="text-xs text-gray-400 uppercase" id="dTimeAgo">AUGUST 11, 2024</div>
          </div>
          
          <div class="border-t border-zinc-800 px-4 py-3 flex items-center gap-3">
            <button><i class="far fa-smile text-2xl"></i></button>
            <input type="text" placeholder="Add a comment..." class="flex-1 bg-transparent text-sm outline-none"/>
            <button class="text-blue-500 font-semibold text-sm opacity-50">Post</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(m);
  return m;
};

const mobileModal = createMobileModal();
const desktopModal = createDesktopModal();

// Ensure modals are hidden on page load
mobileModal.style.display = "none";
desktopModal.style.display = "none";

// Get all posts
const posts = document.querySelectorAll(".post-item");
let currentPost = null;
let currentIndex = 0;

// Store like/save states for each post
const postStates = {};
posts.forEach((_, idx) => {
  postStates[idx] = { liked: false, saved: false, expanded: false };
});

// Create a single post card for mobile
function createMobilePostCard(index) {
  const post = postData[index] || {
    caption: "No caption available",
    likes: 0,
    comments: 0,
    timeAgo: "just now",
  };
  const img = posts[index].querySelector(".post-img");
  const state = postStates[index];

  const card = document.createElement("div");
  card.className = "snap-start snap-always h-full flex flex-col";
  card.dataset.index = index;
  card.innerHTML = `
    <div class="w-full bg-black flex items-center justify-center flex-shrink-0" style="height:60vh">
      <img src="${img.src}" class="w-full h-full object-contain"/>
    </div>
    <div class="px-4 py-3 flex-shrink-0">
      <div class="flex items-center justify-between mb-3">
        <div class="flex gap-4">
          <button class="post-like" data-index="${index}">
            <i class="${
              state.liked
                ? "fas fa-heart text-2xl text-red-500"
                : "far fa-heart text-2xl"
            }"></i>
          </button>
          <button><i class="far fa-comment text-2xl"></i></button>
          <button><i class="far fa-paper-plane text-2xl"></i></button>
        </div>
        <button class="post-save" data-index="${index}">
          <i class="${
            state.saved
              ? "fas fa-bookmark text-2xl"
              : "far fa-bookmark text-2xl"
          }"></i>
        </button>
      </div>
      <div class="font-semibold text-sm mb-2 post-likes" data-index="${index}">${
    post.likes
  } likes</div>
      <div class="text-sm mb-3">
        <span class="font-semibold">zaryab.x2</span>
        <span class="post-caption" data-index="${index}">${
    state.expanded ? post.caption : truncate(post.caption)
  }</span>
        <button class="post-more text-gray-400 ml-1 ${
          post.caption.length <= 100 ? "hidden" : ""
        }" data-index="${index}">
          ${state.expanded ? "less" : "more"}
        </button>
      </div>
      <button class="text-gray-400 text-sm mb-3">View all ${
        post.comments
      } comments</button>
      <div class="text-xs text-gray-400">${post.timeAgo.toUpperCase()}</div>
    </div>
  `;
  return card;
}

// Mobile Modal Elements
const mobileScrollContainer = document.getElementById("mobileScrollContainer");

// Desktop Modal Elements
const dImg = document.getElementById("dImg");
const dCaption = document.getElementById("dCaption");
const dLikes = document.getElementById("dLikes");
const dTime = document.getElementById("dTime");
const dTimeAgo = document.getElementById("dTimeAgo");
const dLike = document.getElementById("dLike");
const dSave = document.getElementById("dSave");
let dLiked = false;
let dSaved = false;

// Mobile: Handle interactions with event delegation
mobileScrollContainer.addEventListener("click", (e) => {
  // Like button
  if (e.target.closest(".post-like")) {
    const btn = e.target.closest(".post-like");
    const index = parseInt(btn.dataset.index);
    const state = postStates[index];
    const post = postData[index];

    state.liked = !state.liked;
    const icon = btn.querySelector("i");

    if (state.liked) {
      icon.className = "fas fa-heart text-2xl text-red-500";
      post.likes++;
    } else {
      icon.className = "far fa-heart text-2xl";
      post.likes--;
    }

    const likesEl = document.querySelector(
      `.post-likes[data-index="${index}"]`
    );
    if (likesEl) likesEl.textContent = `${post.likes} likes`;
  }

  // Save button
  if (e.target.closest(".post-save")) {
    const btn = e.target.closest(".post-save");
    const index = parseInt(btn.dataset.index);
    const state = postStates[index];

    state.saved = !state.saved;
    const icon = btn.querySelector("i");
    icon.className = state.saved
      ? "fas fa-bookmark text-2xl"
      : "far fa-bookmark text-2xl";
  }

  // More/Less button
  if (e.target.closest(".post-more")) {
    const btn = e.target.closest(".post-more");
    const index = parseInt(btn.dataset.index);
    const state = postStates[index];
    const post = postData[index];

    state.expanded = !state.expanded;
    const captionEl = document.querySelector(
      `.post-caption[data-index="${index}"]`
    );
    if (captionEl) {
      captionEl.textContent = state.expanded
        ? post.caption
        : truncate(post.caption);
      btn.textContent = state.expanded ? "less" : "more";
    }
  }
});

// Mobile: Close Modal
document.getElementById("closeMobile").addEventListener("click", () => {
  mobileModal.style.display = "none";
  document.body.classList.remove("modal-open");
  document.body.style.overflow = "auto";
});

// Mobile: Handle swipe down to close with better detection
let touchStartY = 0;
let touchEndY = 0;
let initialScrollTop = 0;
let isDragging = false;

mobileScrollContainer.addEventListener(
  "touchstart",
  (e) => {
    touchStartY = e.touches[0].clientY;
    initialScrollTop = mobileScrollContainer.scrollTop;
    isDragging = false;
  },
  { passive: true }
);

mobileScrollContainer.addEventListener(
  "touchmove",
  (e) => {
    touchEndY = e.touches[0].clientY;
    const currentScrollTop = mobileScrollContainer.scrollTop;

    // If at the very top and trying to pull down, prevent default
    if (currentScrollTop <= 0 && touchEndY > touchStartY) {
      isDragging = true;
      e.preventDefault();
    }
  },
  { passive: false }
);

mobileScrollContainer.addEventListener("touchend", () => {
  const swipeDistance = touchEndY - touchStartY;
  const minSwipeDistance = 150; // Increased threshold

  // Close modal if swiped down significantly from the top
  if (isDragging && initialScrollTop <= 0 && swipeDistance > minSwipeDistance) {
    mobileModal.style.display = "none";
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "auto";
  }

  touchStartY = 0;
  touchEndY = 0;
  initialScrollTop = 0;
  isDragging = false;
});

// Desktop: Like Button
dLike.addEventListener("click", () => {
  dLiked = !dLiked;
  const icon = dLike.querySelector("i");
  if (dLiked) {
    icon.className = "fas fa-heart text-2xl text-red-500";
    currentPost.likes++;
  } else {
    icon.className = "far fa-heart text-2xl";
    currentPost.likes--;
  }
  dLikes.textContent = `${currentPost.likes} likes`;
});

// Desktop: Save Button
dSave.addEventListener("click", () => {
  dSaved = !dSaved;
  const icon = dSave.querySelector("i");
  icon.className = dSaved
    ? "fas fa-bookmark text-2xl"
    : "far fa-bookmark text-2xl";
});

// Desktop: Close Modal
document.getElementById("closeDesktop").addEventListener("click", () => {
  desktopModal.style.display = "none";
  document.body.style.overflow = "auto";
});

// Desktop: Previous/Next Post
document.getElementById("prevPost").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + posts.length) % posts.length;
  openPost(currentIndex);
});

document.getElementById("nextPost").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % posts.length;
  openPost(currentIndex);
});

// Function to open a post
function openPost(index) {
  const post = posts[index];
  const img = post.querySelector(".post-img");
  if (!img || !img.src) return;

  currentIndex = index;
  currentPost = postData[index] || {
    caption: "No caption available",
    likes: 0,
    comments: 0,
    timeAgo: "just now",
  };

  if (isMobile()) {
    // Open Mobile Modal with all posts
    mobileScrollContainer.innerHTML = "";

    // Create cards for all posts
    posts.forEach((_, idx) => {
      const card = createMobilePostCard(idx);
      mobileScrollContainer.appendChild(card);
    });

    mobileModal.style.display = "flex";
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    // Scroll to the clicked post
    setTimeout(() => {
      const targetCard = mobileScrollContainer.querySelector(
        `[data-index="${index}"]`
      );
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }, 0);
  } else {
    // Open Desktop Modal
    dImg.src = img.src;
    dCaption.textContent = currentPost.caption;
    dLikes.textContent = `${currentPost.likes} likes`;
    dTime.textContent = currentPost.timeAgo.toUpperCase();
    dTimeAgo.textContent = currentPost.timeAgo.toUpperCase();
    dLiked = false;
    dSaved = false;
    dLike.querySelector("i").className = "far fa-heart text-2xl";
    dSave.querySelector("i").className = "far fa-bookmark text-2xl";
    desktopModal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
}

// Add click event to all posts
posts.forEach((post, idx) => {
  post.addEventListener("click", () => {
    openPost(idx);
  });
});
