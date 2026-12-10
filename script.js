"use strict";

(() => {
  const menuButton = document.getElementById("menu");
  const navigationLinks = document.getElementById("links");
  const yearElement = document.getElementById("year");

  const setMenuOpen = (open) => {
    if (!menuButton || !navigationLinks) return;
    navigationLinks.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  };

  if (menuButton && navigationLinks) {
    menuButton.addEventListener("click", () => {
      const currentlyOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navigationLinks.querySelectorAll("a[href^=\"#\"]").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (menuButton.getAttribute("aria-expanded") === "true" &&
          !navigationLinks.contains(event.target) && !menuButton.contains(event.target)) {
        setMenuOpen(false);
      }
    });
  }

  if (yearElement) yearElement.textContent = String(new Date().getFullYear());
})();
