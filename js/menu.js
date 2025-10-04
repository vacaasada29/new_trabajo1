// ---------------------------
// SUBMENÚS
// ---------------------------
// - En desktop (> 920px): los enlaces funcionan normal y van a su página.
// - En móvil (<= 920px): 
//    * Primer click en el enlace abre el submenú.
//    * Segundo click en el mismo enlace ya navega a la página.

document.querySelectorAll(".has-submenu > a").forEach(link => {
  link.addEventListener("click", e => {
    const parent = link.parentElement;

    if (window.innerWidth <= 920) {
      if (parent.classList.contains("active")) {
        // Ya estaba abierto → ahora sí dejamos navegar
        return;
      }

      // Primer click: abrimos submenú y evitamos redirección
      e.preventDefault();

      // Cerrar otros submenús abiertos
      document.querySelectorAll(".has-submenu").forEach(item => {
        if (item !== parent) item.classList.remove("active");
      });

      parent.classList.add("active");
    }
  });
});

// ---------------------------
// MENÚ HAMBURGUESA
// ---------------------------
const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".content__navegacion");

toggleBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // opcional: cerrar submenús abiertos al colapsar el menú
  if (!navMenu.classList.contains("active")) {
    document.querySelectorAll(".has-submenu").forEach(item => {
      item.classList.remove("active");
    });
  }
});
