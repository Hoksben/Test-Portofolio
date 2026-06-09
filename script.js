/* ============================================================
   Portofolio — script.js
   Interaksi: tema, navbar, animasi reveal, typing, counter
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Tahun footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Tema gelap/terang ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme");
  if (saved) {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.setAttribute("data-theme", "light");
  }
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ---------- Navbar: scrolled + burger ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 20);

    // progress bar
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = (scrolled * 100).toFixed(2) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    burger?.classList.remove("open");
    navLinks?.classList.remove("open");
    burger?.setAttribute("aria-expanded", "false");
  };
  burger?.addEventListener("click", () => {
    const open = burger.classList.toggle("open");
    navLinks?.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // isi skill bar saat section skills terlihat
          entry.target.querySelectorAll?.(".bar__fill").forEach((fill) => {
            const lvl = fill.getAttribute("data-level");
            if (lvl) fill.style.width = lvl + "%";
          });

          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Counter angka statistik ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10) || 0;
        const dur = 1400;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target).toString();
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterIO.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => counterIO.observe(c));

  /* ---------- Efek mengetik ---------- */
  const typedEl = document.getElementById("typed");
  if (typedEl) {
    const words = [
      "Web Developer",
      "UI Designer",
      "Front-end Enthusiast",
      "Problem Solver",
    ];
    let wi = 0, ci = 0, deleting = false;
    const tick = () => {
      const word = words[wi];
      typedEl.textContent = word.slice(0, ci);
      if (!deleting && ci < word.length) {
        ci++;
        setTimeout(tick, 90);
      } else if (!deleting && ci === word.length) {
        deleting = true;
        setTimeout(tick, 1600);
      } else if (deleting && ci > 0) {
        ci--;
        setTimeout(tick, 45);
      } else {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(tick, 300);
      }
    };
    tick();
  }
})();
