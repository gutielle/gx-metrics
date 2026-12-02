document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  const form = document.getElementById("lead-form");
  const feedback = document.getElementById("form-feedback");

  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const whatsapp = form.whatsapp.value.trim();
      const investimento = form.investimento.value;

      feedback.classList.remove("error");

      if (!nome || !email || !whatsapp || !investimento) {
        feedback.classList.add("error");
        feedback.textContent = "Por favor, preencha todos os campos para continuar.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        feedback.classList.add("error");
        feedback.textContent = "Informe um e-mail válido.";
        return;
      }

      feedback.textContent = `Obrigado, ${nome}! Recebemos sua solicitação de diagnóstico e nossa equipe entrará em contato em breve.`;
      form.reset();
    });
  }
});
