// ============================================================
// CONFIGURAÇÃO — troque pelo número real do WhatsApp da clínica
// Formato: código do país + DDD + número, sem espaços/símbolos
// ============================================================
const WHATSAPP_NUMBER = "5551997891969";

document.addEventListener("DOMContentLoaded", () => {

  // ---------- Links do WhatsApp ----------
  document.querySelectorAll(".js-whatsapp").forEach((link) => {
    const msg = link.dataset.msg || "Olá! Gostaria de agendar uma consulta.";
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // ---------- Menu mobile (sidebar) ----------
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("overlay");

  function openMenu() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
    toggle.setAttribute("aria-expanded", "true");
  }
  function closeMenu() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", () => {
    sidebar.classList.contains("open") ? closeMenu() : openMenu();
  });
  overlay.addEventListener("click", closeMenu);
  sidebar.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // ---------- FAQ accordion ----------
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((el) => el.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // ---------- Scrollspy: destaca o item ativo no menu ----------
  const sections = document.querySelectorAll("main, .hero, .section, .cta-final");
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
  const trackedSections = [...document.querySelectorAll("[id]")].filter((el) =>
    [...navLinks].some((l) => l.getAttribute("href") === `#${el.id}`)
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );
  trackedSections.forEach((section) => observer.observe(section));
});
