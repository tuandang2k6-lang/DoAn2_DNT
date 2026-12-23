// Dữ liệu tin tức mẫu – sửa/thêm bài tại đây
const DS_TIN = [
  { id: 1, loai: 'Sự kiện', ngay: '2026-12-10', anh: 'banner_img1.jpg',
    tieu: 'Giao lưu cùng tác giả tại Tháng sách Kim Đồng',
    tomtat: 'Chuỗi hoạt động đọc sách và giao lưu dành cho bạn đọc nhỏ tuổi cùng gia đình.',
    nd: ['Tháng sách Kim Đồng quay trở lại với chuỗi hoạt động đọc sách, giao lưu tác giả và nhiều ưu đãi dành cho bạn đọc.',
         'Chương trình diễn ra tại trụ sở nhà xuất bản, miễn phí tham gia. Bạn đọc nhỏ tuổi sẽ có cơ hội trò chuyện cùng tác giả và nhận quà lưu niệm.',
         'Vui lòng theo dõi fanpage của nhà xuất bản để cập nhật thời gian cụ thể.'] },
  { id: 2, loai: 'Hoạt động', ngay: '2026-12-05', anh: 'banner_img2.jpg',
    tieu: 'Kim Đồng trao tặng sách cho thư viện vùng cao',
    tomtat: 'Hàng nghìn đầu sách được gửi tới các điểm trường, góp phần lan tỏa văn hóa đọc.',
    nd: ['Trong khuôn khổ chương trình công tác xã hội, nhà xuất bản đã trao tặng nhiều tủ sách cho các điểm trường vùng cao.',
         'Mỗi tủ sách gồm truyện tranh, sách kỹ năng và sách khoa học dành cho học sinh tiểu học và trung học cơ sở.'] },
  { id: 3, loai: 'Điểm sách', ngay: '2026-11-28', anh: 'banner_img3.jpg',
    tieu: 'Điểm sách tháng 12: những tựa sách đáng đọc',
    tomtat: 'Gợi ý các tựa sách thiếu nhi, manga và sách kiến thức được yêu thích trong tháng.',
    nd: ['Tháng này, bạn đọc có thể bắt đầu với những bộ truyện tranh quen thuộc cùng các tựa sách khoa học dễ đọc.',
         'Các bộ combo và sách mới đang có mặt tại mục Sản phẩm với mức giá ưu đãi.'] },
  { id: 4, loai: 'Lịch phát hành', ngay: '2026-11-20', anh: 'banner_img4.jpg',
    tieu: 'Lịch phát hành sách định kỳ tháng 12',
    tomtat: 'Cập nhật những đầu sách dự kiến lên kệ trong tháng cuối năm.',
    nd: ['Nhà xuất bản phát hành sách mới vào các ngày cố định trong tháng. Lịch cụ thể sẽ được cập nhật tại trang này.',
         'Bạn có thể đặt trước các tựa sách quan tâm để nhận hàng sớm nhất.'] },
  { id: 5, loai: 'Sự kiện', ngay: '2026-11-12', anh: 'banner_img5.jpg',
    tieu: 'Siêu ưu đãi mua 1 tặng 1 dành cho bạn đọc',
    tomtat: 'Chương trình khuyến mãi dành cho nhiều đầu sách trong thời gian có hạn.',
    nd: ['Chương trình mua 1 tặng 1 áp dụng cho một số đầu sách trong mục Siêu ưu đãi.',
         'Số lượng có hạn, vui lòng xem chi tiết tại trang sản phẩm.'] },
  { id: 6, loai: 'Hoạt động', ngay: '2026-11-03', anh: 'banner_img6.jpg',
    tieu: 'Ngày hội đọc sách cùng gia đình',
    tomtat: 'Không gian đọc, vẽ và trò chơi dành cho các bé và phụ huynh.',
    nd: ['Ngày hội mang đến góc đọc sách, hoạt động vẽ tranh và nhiều trò chơi bổ ích cho cả gia đình.',
         'Chương trình hướng tới việc hình thành thói quen đọc sách ngay từ nhỏ.'] }
];
const LOAI = ['Tất cả', 'Hoạt động', 'Sự kiện', 'Điểm sách', 'Lịch phát hành'];
const IMG = f => `../../Asset/IMG/banner/${f}`;
const ngay = s => new Date(s).toLocaleDateString('vi-VN');
const dich = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function theTin(t) {
  return `<a class="tin-card" href="TinTuc.html?id=${t.id}">
    <img src="${IMG(t.anh)}" alt="">
    <div class="tin-body"><span class="tin-tag">${dich(t.loai)}</span>
      <h3>${dich(t.tieu)}</h3><p>${dich(t.tomtat)}</p>
      <small><i class="far fa-calendar-alt"></i> ${ngay(t.ngay)}</small></div></a>`;
}

function hienDanhSach(loai) {
  const ds = DS_TIN.filter(t => loai === 'Tất cả' || t.loai === loai);
  document.getElementById('tin-main').innerHTML =
    `<div class="tin-tabs">${LOAI.map(l => `<a href="TinTuc.html?loai=${encodeURIComponent(l)}" class="${l === loai ? 'on' : ''}">${l}</a>`).join('')}</div>
     <div class="tin-grid">${ds.map(theTin).join('') || '<p class="order-empty">Chưa có bài viết.</p>'}</div>`;
}

function hienChiTiet(t) {
  document.title = t.tieu + ' - Nhà xuất bản Kim Đồng';
  document.getElementById('title-top').textContent = 'TIN TỨC';
  document.getElementById('title-link-mini').textContent = '/ ' + t.loai;
  const lienQuan = DS_TIN.filter(x => x.id !== t.id && x.loai === t.loai).slice(0, 2)
    .concat(DS_TIN.filter(x => x.id !== t.id && x.loai !== t.loai)).slice(0, 3);
  document.getElementById('tin-main').innerHTML = `
    <article class="tin-bai">
      <span class="tin-tag">${dich(t.loai)}</span>
      <h1>${dich(t.tieu)}</h1>
      <small><i class="far fa-calendar-alt"></i> ${ngay(t.ngay)}</small>
      <img src="${IMG(t.anh)}" alt="">
      ${t.nd.map(p => `<p>${dich(p)}</p>`).join('')}
      <a class="a-red" href="TinTuc.html"><i class="fas fa-arrow-left"></i> Quay lại tin tức</a>
    </article>
    <h2 class="tin-lq">Bài viết liên quan</h2>
    <div class="tin-grid">${lienQuan.map(theTin).join('')}</div>`;
}

const q = new URLSearchParams(location.search);
const bai = DS_TIN.find(t => t.id === Number(q.get('id')));
bai ? hienChiTiet(bai) : hienDanhSach(LOAI.includes(q.get('loai')) ? q.get('loai') : 'Tất cả');
