document.addEventListener("DOMContentLoaded", () => {
  // Menu hamburger mobile
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("menu-nav");
  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Validation réservation
  const form = document.getElementById("reservation-form");
  const feedback = document.getElementById("res-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = document.getElementById("res-nom").value.trim();
    const date = document.getElementById("res-date").value;
    const personnes = parseInt(document.getElementById("res-personnes").value, 10);

    if (!nom || !date || isNaN(personnes) || personnes < 1 || personnes > 16) {
      feedback.textContent = "Veuillez renseigner un nom, une date et un nombre de personnes valide (1 à 16).";
      feedback.className = "feedback err";
      return;
    }
    feedback.textContent = `Réservation confirmée pour ${nom} (${personnes} pers.) le ${date}.`;
    feedback.className = "feedback ok";
    form.reset();
    document.getElementById("res-personnes").value = "2";
  });
});
