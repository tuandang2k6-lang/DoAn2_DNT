document.querySelectorAll('.input-find').forEach(o => o.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); location.href = 'DanhMucSP.html?maTheLoai=get-all&q=' + encodeURIComponent(o.value); }
}));
