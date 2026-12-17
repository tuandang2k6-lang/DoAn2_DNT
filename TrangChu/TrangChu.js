// Trình chiếu banner
(() => {
  const anh = document.querySelectorAll('.img-banner'), cham = document.querySelectorAll('.dot');
  if (!anh.length) return;
  let i = 0;
  const hien = n => {
    i = (n + anh.length) % anh.length;
    anh.forEach((a, j) => a.style.display = j === i ? 'block' : 'none');
    cham.forEach((c, j) => c.classList.toggle('active', j === i));
  };
  document.querySelector('.btn-left')?.addEventListener('click', () => hien(i - 1));
  document.querySelector('.btn-right')?.addEventListener('click', () => hien(i + 1));
  hien(0); setInterval(() => hien(i + 1), 4000);
})();
