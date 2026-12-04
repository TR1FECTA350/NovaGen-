/*
  NovaGen — main.js
  Site-wide behaviour shared by every page.

  Scroll reveal: elements with the class "reveal" fade in as they
  scroll into view. Skipped when the visitor prefers reduced motion.
*/
(function () {
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length === 0 || prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  // Hide the items only now that we know they will be revealed again.
  document.documentElement.classList.add("reveal-enabled");

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
})();
