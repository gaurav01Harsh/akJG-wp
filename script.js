// === Mobile Nav Toggle ===
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

// === Auto Year ===
document.querySelectorAll("[id^='year']").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// === Contact Form ===
function handleForm(event) {
  event.preventDefault();
  alert("Thanks for reaching out! I’ll reply soon.");
  event.target.reset();
}

// === 3D Portrait Tilt + Glow ===
const pixelImg = document.querySelector(".profile-pixel");
const heroContainer = document.querySelector(".hero-img");

if (pixelImg && heroContainer) {
  heroContainer.addEventListener("mousemove", e => {
    const rect = heroContainer.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const cx = rect.width / 2, cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * 10, rotY = ((x - cx) / cx) * -10;
    const lightX = ((x - cx) / cx) * 30, lightY = ((y - cy) / cy) * 30;
    pixelImg.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
    pixelImg.style.boxShadow = `
      ${-lightX}px ${lightY}px 25px rgba(0,0,0,0.2),
      ${lightX * 0.2}px ${-lightY * 0.2}px 40px rgba(0,191,166,0.4)
    `;
  });
  heroContainer.addEventListener("mouseleave", () => {
    pixelImg.style.transform = "rotateX(0) rotateY(0) scale(1)";
    pixelImg.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
  });
}

// === Scroll Reveal Animation ===
const reveals = document.querySelectorAll(".reveal");
const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) el.classList.add("visible");
  });
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
