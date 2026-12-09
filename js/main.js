/* =========================================================
   Campus Event Manager — shared JavaScript (all pages)
   Handles: mobile navigation menu, back-to-top button,
   current year in the footer.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // ----- Mobile navigation toggle -----
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
      navToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
    });
  }

  // ----- Back-to-top button: show it after scrolling down -----
  const toTop = document.getElementById("to-top");

  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        toTop.classList.add("visible");
      } else {
        toTop.classList.remove("visible");
      }
    });

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ----- Current year in the footer -----
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
