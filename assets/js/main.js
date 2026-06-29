/* Automobile Visétoise — interactions UI
   (header sticky, menu mobile, animations d'apparition) */
(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".burger");
  const body = document.body;

  /* --- Header : passe en mode "solide" au scroll --- */
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --- Menu mobile --- */
  if (burger) {
    burger.addEventListener("click", () => {
      body.classList.toggle("nav-open");
    });
    document.querySelectorAll(".nav a").forEach((a) =>
      a.addEventListener("click", () => body.classList.remove("nav-open"))
    );
  }

  /* --- Animations d'apparition au scroll --- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
