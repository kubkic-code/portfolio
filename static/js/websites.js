/* websites.js — scale živých náhledů, lazy-load iframe a reveal animace */
(function () {
  "use strict";
  const cards = document.querySelectorAll(".site-card");
  if (!cards.length) return;

  function fit(preview) {
    const f = preview.querySelector("iframe");
    if (f) preview.style.setProperty("--scale", preview.clientWidth / 1280);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const card = e.target;
      card.classList.add("is-visible");
      const preview = card.querySelector(".site-card__preview");
      const f = preview.querySelector("iframe");
      fit(preview);
      if (f && !f.src) {
        f.addEventListener("load", () => f.classList.add("is-loaded"));
        f.src = f.dataset.src;
      }
      io.unobserve(card);
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });

  cards.forEach((c, i) => { c.style.setProperty("--i", i % 3); io.observe(c); });
  window.addEventListener("resize", () =>
    document.querySelectorAll(".site-card__preview").forEach(fit));
})();

