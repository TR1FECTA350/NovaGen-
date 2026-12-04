/*
  NovaGen — navigation.js
  Header behaviour:
  1. Mobile menu: opens and closes with the menu button, closes with Esc,
     when a link is chosen, when focus leaves the header, or when the
     window becomes desktop-sized.
  2. Scroll state: adds "is-scrolled" so the transparent homepage header
     turns white once the page is scrolled.
*/
(function () {
  const header = document.querySelector("[data-site-header]");

  if (!header) {
    return;
  }

  const menuButton = header.querySelector(".nav-toggle");
  const menu = document.getElementById(menuButton.getAttribute("aria-controls"));
  const desktopQuery = window.matchMedia("(min-width: 1024px)");

  function isMenuOpen() {
    return menuButton.getAttribute("aria-expanded") === "true";
  }

  function setMenuOpen(shouldOpen) {
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    header.classList.toggle("is-menu-open", shouldOpen);
  }

  menuButton.addEventListener("click", function () {
    setMenuOpen(!isMenuOpen());
  });

  // Close after a link is chosen (important for in-page links)
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  // Esc closes the menu and returns focus to the menu button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  // Close when keyboard focus moves outside the header
  header.addEventListener("focusout", function (event) {
    if (isMenuOpen() && !header.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  // The mobile menu never stays open on desktop layouts
  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      setMenuOpen(false);
    }
  });

  function updateScrollState() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();
})();
