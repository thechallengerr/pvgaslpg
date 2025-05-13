document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu submenu toggle
  document.querySelectorAll('.mobile-menu-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const submenu = this.parentElement.querySelector('.mobile-submenu');
      submenu.classList.toggle('hidden');
    });
  });

  // Mobile menu open/close
  const menuBtn = document.getElementById('headerMenuBtn');
  const mobileMenu = document.getElementById('headerMobileMenu');
  const closeMenuBtn = document.getElementById('headerCloseMenuBtn');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.remove('translate-x-full');
    });
  }
  if (closeMenuBtn && mobileMenu) {
    closeMenuBtn.addEventListener('click', function () {
      mobileMenu.classList.add('translate-x-full');
    });
  }
}); 