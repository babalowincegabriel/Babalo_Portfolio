const welcomeGate = document.getElementById("welcomeGate");
const greetingEl = document.getElementById("greeting");

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning!";
  if (hour < 18) return "Good afternoon!";
  return "Good evening!";
}

if (greetingEl) {
  greetingEl.textContent = getGreeting();
}

const clockEl = document.getElementById("clock");

function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  clockEl.textContent = `${date} · ${time}`;
}

updateClock();
setInterval(updateClock, 1000);

const typeEl = document.getElementById("typewriter");
const roles = ["2nd Year BSIT Student", "Software & Web Developer", "UI Layout Designer", "Problem Solver"];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typeEl) return;
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typeEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      return setTimeout(typeLoop, 1400);
    }
    return setTimeout(typeLoop, 85);
  }

  charIndex--;
  typeEl.textContent = current.slice(0, charIndex);
  if (charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    return setTimeout(typeLoop, 350);
  }
  setTimeout(typeLoop, 45);
}

setTimeout(typeLoop, 900);

const portfolioGlow = document.getElementById("portfolioGlow");
const gateGlow = document.getElementById("glow");
const mouse = { x: null, y: null };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  if (portfolioGlow) {
    portfolioGlow.style.left = e.clientX + "px";
    portfolioGlow.style.top = e.clientY + "px";
  }

  if (gateGlow && welcomeGate && !welcomeGate.classList.contains("is-hidden")) {
    gateGlow.style.left = e.clientX + "px";
    gateGlow.style.top = e.clientY + "px";
  }
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

const canvas = document.getElementById("portfolioParticles");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
}

function initParticles() {
  if (!canvas) return;
  const count = Math.min(95, Math.floor((canvas.width * canvas.height) / 15500));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: Math.random() * 1.6 + 0.6,
  }));
}

function drawParticles() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(124, 196, 255, 0.75)";
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.22 * (1 - dist / 120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 160) {
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.45 * (1 - dm / 160)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();

const card = document.getElementById("card");

document.addEventListener("mousemove", (e) => {
  if (!card || !welcomeGate || welcomeGate.classList.contains("leaving") || welcomeGate.classList.contains("is-hidden")) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 6;
  const y = (e.clientY / window.innerHeight - 0.5) * -6;
  card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg)`;
});

const enterBtn = document.getElementById("enterBtn");

function handleEnter() {
  if (!welcomeGate) return;
  welcomeGate.classList.add("leaving");
  if (card) card.style.transform = "";
  setTimeout(() => {
    welcomeGate.classList.add("is-hidden");
  }, 650);
}

if (enterBtn) {
  enterBtn.addEventListener("click", handleEnter);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && welcomeGate && !welcomeGate.classList.contains("is-hidden")) {
    handleEnter();
  }
});