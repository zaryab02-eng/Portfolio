// Edit projects here. type: "client" or "personal"
const projects = [
  { title: "Neu Natusz Healthcare", type: "client", img: "neu-natusz.png", url: "https://natusz.pages.dev",
    text: "Website and owner-run admin app for a pharmaceutical marketing company.",
    points: ["Product pages, GSAP gallery and WhatsApp enquiry button", "Installable admin PWA: the owner updates products from his phone", "Pre-rendered pages, JSON-LD and sitemap for SEO"],
    stack: "React, Vite, Tailwind CSS, GSAP, Firebase, Cloudinary, Cloudflare Pages" },
  { title: "Gym-Z", type: "client", img: "gym-z.png", url: "https://gymzee.vercel.app",
    text: "Offline-capable gym membership PWA for The Gainer Gym.",
    points: ["Needs Attention dashboard, renewals, Loyalty Streaks and blacklist", "Public Gym Rankings leaderboard", "Firestore data organised per gym"],
    stack: "React, Vite, Tailwind CSS, React Router, Firebase, PWA" },
  { title: "Sham's Alam Gun House", type: "client", img: "shams-alam.png", url: "https://shamsalamgunhouse.vercel.app",
    text: "Website for a licensed firearm restoration workshop with a 90-year, four-generation history.",
    points: ["Keyboard-accessible before/after slider", "Framer Motion animations and typed content", "Lazy loading, code-splitting and WhatsApp contact"],
    stack: "React, TypeScript, Vite, Tailwind CSS, Framer Motion" },
  { title: "Sayit", type: "personal", img: "sayit.png", url: "https://sayit-two.vercel.app",
    text: "Anonymous confession app for your city.",
    points: ["GPS city detection, live feeds and a Leaflet hotspot map", "Private rooms, moderation, English, Hindi and Urdu", "Share-to-Story card"],
    stack: "React 19, Vite, Tailwind CSS 4, Firebase, Leaflet" },
  { title: "AI Escape", type: "personal", img: "ai-escape.png", url: "https://aiescape.vercel.app",
    text: "Real-time multiplayer escape room where the Gemini API writes the puzzles.",
    points: ["Four custom mini-games and a leaderboard", "Realtime player sync, admin controls and PDF export"],
    stack: "React, Firebase Realtime Database, Gemini API" },
];

const links = [
  ["fa-solid fa-envelope", "mohdzaryab99@gmail.com", "mailto:mohdzaryab99@gmail.com"],
  ["fa-brands fa-linkedin", "LinkedIn", "https://www.linkedin.com/in/mohd-zaryab-678295365"],
  ["fa-brands fa-github", "GitHub", "https://github.com/zaryab02-eng"],
  ["fa-brands fa-x-twitter", "X", "https://x.com/zaryab212"],
  ["fa-brands fa-youtube", "YouTube", "https://youtube.com/@fr.zaryab"],
];

const stories = {
  about: `<p>I'm a frontend developer working mainly with React, Tailwind CSS and Firebase. As a freelancer I've taken real projects from the client's brief to a live site: layout, components, Firebase, SEO and deployment.</p>
    <p>I use AI tools like Claude and Gemini to build faster, understand unfamiliar code and fix errors. My JavaScript fundamentals are what I'm actively strengthening, and I'm looking for a junior role or internship where I can learn inside a team.</p>`,
  skills: `<p><b>Core</b><br>HTML5, CSS3, JavaScript, React, Tailwind CSS</p>
    <p><b>Also used</b><br>TypeScript, React Router, Vite, GSAP, Framer Motion</p>
    <p><b>Backend exposure</b><br>Firebase Auth, Firestore, Realtime Database, REST APIs</p>
    <p><b>Web platform</b><br>Responsive design, PWAs, SEO and accessibility basics</p>
    <p><b>Tools</b><br>Git, GitHub, Vercel, Cloudflare Pages, Claude, Gemini</p>
    <p class="muted">Currently learning: MySQL</p>`,
  links: `<div class="links">${links.map(([i, t, u]) => `<a href="${u}" target="_blank" rel="noopener"><i class="${i}"></i>${t}</a>`).join("")}</div>`,
  contact: `<form id="form">
    <input name="name" placeholder="Name" aria-label="Name" required>
    <input name="email" type="email" placeholder="Email" aria-label="Email" required>
    <input name="subject" placeholder="Subject" aria-label="Subject" required>
    <textarea name="message" rows="4" placeholder="Message…" aria-label="Message" required></textarea>
    <button class="btn primary">Send message</button>
    <p id="status" role="status"></p></form>`,
};

const $ = (s) => document.querySelector(s);
const modal = $("#modal");
const content = $("#content");
const liked = new Set();
let visible = projects;
let current = -1; // index of the open project, -1 for stories

const head = (title) => `<div class="head"><img src="dp.webp" alt="">${title}</div>`;

function open(html) {
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function openPost(i) {
  current = i;
  const p = visible[i];
  const on = liked.has(p.title);
  open(`${head("zaryab.x2")}
    <img class="shot" src="${p.img}" alt="${p.title} screenshot">
    <div class="body">
      <div class="row">
        <button id="like" aria-label="Like" aria-pressed="${on}" class="${on ? "liked" : ""}"><i class="${on ? "fa-solid" : "fa-regular"} fa-heart"></i></button>
        <button data-step="-1" aria-label="Previous project"><i class="fa-solid fa-chevron-left"></i></button>
        <button data-step="1" aria-label="Next project"><i class="fa-solid fa-chevron-right"></i></button>
        <a class="btn primary" href="${p.url}" target="_blank" rel="noopener">Visit live site</a>
      </div>
      <p><b>${p.title}</b><br>${p.text}</p>
      <ul>${p.points.map((t) => `<li>${t}</li>`).join("")}</ul>
      <p class="muted">${p.stack}</p>
    </div>`);
}

function openStory(key) {
  current = -1;
  open(`${head(key[0].toUpperCase() + key.slice(1))}<div class="body">${stories[key]}</div>`);
}

function renderGrid(tab = "all") {
  visible = projects.filter((p) => tab === "all" || p.type === tab);
  $("#grid").innerHTML = visible
    .map((p, i) => `<button class="post" data-post="${i}" aria-label="${p.title}"><img src="${p.img}" alt="" loading="lazy"><span>${p.title}</span></button>`)
    .join("");
}

document.addEventListener("click", async (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  const { story, post, tab, step } = t.dataset;

  if (story) openStory(story);
  else if (post) openPost(+post);
  else if (step) openPost((current + +step + visible.length) % visible.length);
  else if (tab) {
    document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b === t));
    renderGrid(tab);
  } else if (t.id === "like") {
    const name = visible[current].title;
    liked.has(name) ? liked.delete(name) : liked.add(name);
    openPost(current);
  } else if (t.classList.contains("close")) modal.close();
  else if (t.id === "theme") {
    const light = document.documentElement.classList.toggle("light");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  } else if (t.id === "music") {
    const audio = $("#audio");
    audio.paused ? audio.play() : audio.pause();
  } else if (t.id === "share") {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        t.textContent = "Link copied";
      }
    } catch {}
  }
});

// Close when the dark backdrop is clicked
modal.addEventListener("click", (e) => e.target === modal && modal.close());

document.addEventListener("keydown", (e) => {
  if (!modal.open || current < 0) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) openPost((current + step + visible.length) % visible.length);
});

["play", "pause"].forEach((type) =>
  $("#audio").addEventListener(type, () => {
    const playing = type === "play";
    $("#music").setAttribute("aria-pressed", playing);
    $("#music i").className = `fa-solid fa-${playing ? "pause" : "play"}`;
  }),
);

// Contact form (EmailJS)
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector(".btn");
  const status = form.querySelector("#status");
  btn.disabled = true;
  btn.textContent = "Sending…";
  try {
    await emailjs.send("service_t0pkj1m", "template_xollod1",
      { ...Object.fromEntries(new FormData(form)), timestamp: new Date().toLocaleString() },
      "Kcw2OelEsgCdHlfwN");
    status.textContent = "Message sent. I'll get back to you soon.";
    form.reset();
  } catch {
    status.textContent = "Message not sent. Please email me directly.";
  }
  btn.disabled = false;
  btn.textContent = "Send message";
});

try {
  if (localStorage.getItem("theme") === "light") document.documentElement.classList.add("light");
} catch {}
renderGrid();
