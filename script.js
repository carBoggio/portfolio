// ---- Data ----------------------------------------------------------------

const PROJECTS = [
  {
    title: "Bosch Future Mobility Challenge — Team Aura",
    date: "Dec 2025 – Present",
    badge: "Flagship",
    desc: "Selected to compete in the Bosch Future Mobility Challenge. Developed autonomous driving algorithms for a 1:10 scale vehicle: real-time lane detection, obstacle avoidance, sensor fusion and motor control, traffic sign recognition, and intersection navigation using computer vision.",
    stack: ["OpenCV", "Computer Vision", "Sensor Fusion", "Object Detection"],
    link: "https://github.com/Bosch-Aura/AURA-2026",
    featured: true,
  },
  {
    title: "Facial Recognition System",
    date: "Mar 2025 – Aug 2024",
    desc: "Multi-stage facial recognition pipeline: face detection with RetinaFace, alignment via Mediapipe landmarks and OpenCV rotation, normalization with Mediapipe masking, and recognition through both KNN classification and ArcFace-generated identity embeddings.",
    stack: ["RetinaFace", "Mediapipe", "ArcFace", "KNN", "OpenCV"],
    link: "https://github.com/carBoggio/facial_recognition_system",
  },
  {
    title: "Custom Programming Language",
    date: "Aug 2024 – Nov 2024",
    desc: "Led the design and implementation of a custom programming language in Kotlin, with support for arithmetic operations and control structures — a deep dive into compiler design.",
    stack: ["Kotlin", "Compiler Design"],
    link: null,
  },
  {
    title: "React + TypeScript Front-End",
    date: "Mar 2024 – Jul 2024",
    desc: "Collaborated with a peer to build a web application using React and TypeScript, implementing state management and API integration for a dynamic, user-friendly interface.",
    stack: ["React", "TypeScript"],
    link: null,
  },
  {
    title: "Fullstack CRUD Application",
    date: "Aug 2023 – Dec 2023",
    desc: "Worked with a team of 9 developers to build a CRUD application with a RESTful API — dynamic front-end, Prisma-powered database, and back-end endpoints supporting full CRUD operations.",
    stack: ["Express", "React", "TypeScript", "Prisma"],
    link: null,
  },
];

const HACKATHONS = [
  {
    name: "Stellar Give Hackathon",
    date: "Aug 2025",
    result: "🥇 1st Place",
    desc: "Developed an innovative solution on the Stellar network focused on leveraging blockchain for social impact and transparent giving.",
  },
  {
    name: "Meridian Stellar Hackathon",
    date: "Sep 2025",
    result: "🏅 5th Place",
    desc: "Ranked in the top 10 globally at the Stellar conference hackathon. Won a scholarship to Brazil for the Meridian conference.",
  },
  {
    name: "Stellar House / Hack+ / Lab",
    date: "Nov 2025",
    result: "🎓 Scholarship",
    desc: "Won a scholarship to Buenos Aires for Stellar Hack and Dev Connect. Implemented smart contracts and financial primitives using Soroban, and collaborated on decentralized patent funding (Lumina Lab).",
  },
  {
    name: "ETHGlobal",
    date: "2025",
    result: "Participant",
    desc: "Built decentralized applications and explored the latest L2 solutions at one of the world's most prestigious Ethereum hackathons.",
  },
];

// ---- Render ----------------------------------------------------------------

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card ${p.featured ? "featured" : ""}">
      <div class="project-card-head">
        <h3 class="project-title">${p.title}</h3>
        ${p.badge ? `<span class="project-badge">${p.badge}</span>` : ""}
      </div>
      <p class="project-desc">${p.desc}</p>
      <div class="project-stack">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
      ${p.link
        ? `<a class="project-link" href="${p.link}" target="_blank" rel="noopener">View repository →</a>`
        : `<span class="project-link disabled">Details on request</span>`}
    </article>
  `).join("");
}

function renderHackathons() {
  const grid = document.getElementById("hackathonsGrid");
  grid.innerHTML = HACKATHONS.map(h => `
    <article class="hackathon-card">
      <div class="hackathon-head">
        <span class="hackathon-name">${h.name}</span>
        <span class="hackathon-date">${h.date}</span>
      </div>
      <span class="hackathon-result">${h.result}</span>
      <p class="hackathon-desc">${h.desc}</p>
    </article>
  `).join("");
}

// ---- Interactions ------------------------------------------------------

function setupRevealOnScroll() {
  const targets = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(t => io.observe(t));
}

function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

renderProjects();
renderHackathons();
setupRevealOnScroll();
setupNavToggle();
