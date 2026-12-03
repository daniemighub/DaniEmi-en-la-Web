
/* =================================
   MENÚ HAMBURGUESA
================================= */

const menuToggle = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel a");

menuToggle.addEventListener("click", () => {
  const isOpen = menuPanel.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Cerrar menú" : "Abrir menú"
  );

  document.body.classList.toggle("menu-open", isOpen);
});

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    menuPanel.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");

    document.body.classList.remove("menu-open");
  });
});


/* =================================
   CRISTAL Y BOTÓN SUPERIOR
================================= */

window.addEventListener("scroll", () => {
  document.body.classList.toggle(
    "show-top-glass",
    window.scrollY > 20
  );
});


/* =================================
   LOGOTIPO ESTÁTICO
================================= */

// En esta página el logotipo no necesita animación.
// Su tamaño se establece directamente en CSS.
