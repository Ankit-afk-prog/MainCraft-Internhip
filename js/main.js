// Shared behavior across all pages: mobile nav toggle + dropdown tap support.
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
      const expanded = links.classList.contains("open");
      toggle.setAttribute("aria-expanded", String(expanded));
    });
  }

  // On small screens, tapping "Services" should expand the dropdown
  // instead of relying on hover.
  const dropdownParent = document.querySelector(".has-dropdown > a");
  const dropdownWrap = document.querySelector(".has-dropdown");
  if (dropdownParent && dropdownWrap) {
    dropdownParent.addEventListener("click", function (e) {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        dropdownWrap.classList.toggle("open");
      }
    });
  }

  // Highlight the current page in the nav.
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current) link.classList.add("active");
  });
});
