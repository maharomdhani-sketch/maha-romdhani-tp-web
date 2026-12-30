document.addEventListener("DOMContentLoaded", () => {
  // 1. Mode sombre / clair
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("cv-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Mode clair";
  }
  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    themeBtn.textContent = isDark ? "Mode clair" : "Mode sombre";
    localStorage.setItem("cv-theme", isDark ? "dark" : "light");
  });

  // 2. Animation des barres de compétences
  document.querySelectorAll(".fill").forEach((bar) => {
    const level = bar.getAttribute("data-level");
    setTimeout(() => { bar.style.width = `${level}%`; }, 150);
  });

  // 3. Bouton retour en haut
  const topBtn = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 220);
  });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 4. Validation du formulaire de contact
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = form.nom.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nom || !email || !message) {
      feedback.textContent = "Veuillez remplir tous les champs.";
      feedback.className = "feedback err";
      return;
    }
    if (!emailRegex.test(email)) {
      feedback.textContent = "Veuillez saisir une adresse e-mail valide.";
      feedback.className = "feedback err";
      return;
    }
    feedback.textContent = `Merci ${nom}, votre message a bien été enregistré.`;
    feedback.className = "feedback ok";
    form.reset();
  });
});
