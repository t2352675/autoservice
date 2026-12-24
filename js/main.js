document.addEventListener('DOMContentLoaded', () => {
  // --- Мобильное меню ---
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('nav--open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // --- Валидация формы ---
  const form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const success = form.querySelector('.form-success');
      if (success) success.classList.add('form-success--show');
      form.reset();
      setTimeout(() => success && success.classList.remove('form-success--show'), 5000);
    });
  }
});