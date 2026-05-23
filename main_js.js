// ===========================
// 102 MARKETING — SHARED JS
// ===========================

// Dark mode — lưu vào localStorage
function toggleDark() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('toggle-btn');
  if (btn) btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
}

// Áp dụng theme đã lưu khi load trang
(function () {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
    const btn = document.getElementById('toggle-btn');
    if (btn) btn.textContent = '☀️ Light';
  }
})();

// Hamburger menu mobile
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open');
}

// Đóng menu khi click ra ngoài
document.addEventListener('click', function (e) {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});
