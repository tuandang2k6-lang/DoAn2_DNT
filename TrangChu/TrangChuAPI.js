function the(t) {
  return `<a class="the-truyen" href="ChiTietSP.html?maTruyen=${t.maTruyen}">
    <img src="${anhTruyen(t.anhTruyen)}" alt=""><p>${t.tenTruyen}</p><b>${Number(t.giaBan).toLocaleString('vi-VN')}đ</b></a>`;
}
function getTruyenByCount(id, ds, n) {
  const o = document.getElementById(id);
  if (o) o.innerHTML = ds.slice(0, n).map(the).join('');
}
function getTruyenByTheLoai(ma, xong) {
  const q = (new URLSearchParams(location.search).get('q') || '').toLowerCase();
  fetch('https://localhost:44366/api/ControllersTruyen/Get-All').then(r => r.json()).then(ds =>
    xong(ds.filter(t => (ma === 'get-all' || t.maTheLoai === ma) && t.tenTruyen.toLowerCase().includes(q))));
}
addEventListener('DOMContentLoaded', () => {
  const muc = { sachmoi: 0, combo: 1, wingsbooks: 2, mangacomic: 3, doraemon: 4, thangsachkimdong: 5, sieuuudai: 6 };
  getTruyenByTheLoai('get-all', ds => Object.entries(muc).forEach(([lop, i]) => {
    const o = document.querySelector('.list-product.' + lop + ' .list-item');
    if (o) o.innerHTML = ds.filter(t => t.maTheLoai === 'TL' + i).map(the).join('');
  }));
});
