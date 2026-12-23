// Header + footer dùng chung cho toàn bộ trang khách hàng
(function () {
  const A = '../../Asset/';
  const KD = window.KD = {};

  KD.header = function () {
    document.write(`
<div class="topbar"><div class="wrap">
  <span class="topbar-msg"><i class="fas fa-book-open"></i> Chào mừng bạn đến với NXB Kim Đồng</span>
  <div class="topbar-right">
    <a href="tel:+841900571595"><i class="fas fa-phone-alt"></i> (+84) 1900571595</a>
    <a href="mailto:cskh_online@nxbkimdong.com.vn"><i class="fas fa-envelope"></i> cskh_online@nxbkimdong.com.vn</a>
    <span class="topbar-social">
      <a href="https://www.facebook.com/nxbkimdong" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
      <a href="https://www.instagram.com/kimdongbooks" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
      <a href="https://www.youtube.com/user/KimDongPublishingHou" target="_blank" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
    </span>
  </div>
</div></div>

<header class="site-header"><div class="wrap header-main">
  <a class="brand" href="TrangChu.html"><img src="${A}IMG/banner/logo.png" alt="NXB Kim Đồng"></a>

  <div class="search">
    <input type="text" class="input-find" placeholder="Tìm tên sách, bộ truyện...">
    <button type="button" class="button-find" aria-label="Tìm kiếm"><i class="fas fa-search"></i></button>
  </div>

  <div class="actions">
    <div id="LoginFalse" class="acc">
      <a class="btn-ghost" href="DangNhap.html"><i class="far fa-user"></i><span>Đăng nhập</span></a>
      <a class="btn-solid" href="DangKy.html">Đăng ký</a>
    </div>
    <div id="LoginTrue" class="acc">
      <a class="btn-ghost" href="DonHangCuaToi.html" title="Đơn hàng của tôi"><i class="fas fa-user-circle"></i><span id="NameUserLogin">Khách</span></a>
      <button type="button" class="dangxuat btn-ghost" title="Đăng xuất"><i class="fas fa-sign-out-alt"></i><span>Thoát</span></button>
    </div>
    <a id="giohang" class="cart" href="GioHang.html" aria-label="Giỏ hàng">
      <i class="fas fa-shopping-bag"></i><span class="soluong">0</span>
    </a>
    <button type="button" class="burger" aria-label="Menu"><i class="fas fa-bars"></i></button>
  </div>
</div></header>

<nav class="mainnav"><div class="wrap nav-row">
  <div class="danhmucsanpham">
    <div class="cat-btn"><i class="fas fa-th-large"></i> DANH MỤC SẢN PHẨM <i class="fas fa-angle-down"></i></div>
    <div class="list-box"><ul></ul></div>
  </div>
  <ul class="nav-links">
    <li><a href="TrangChu.html">Trang chủ</a></li>
    <li><a href="DanhMucSP.html?maTheLoai=TL0">Sách mới</a></li>
    <li><a href="DanhMucSP.html?maTheLoai=TL1">Combo</a></li>
    <li><a href="DanhMucSP.html?maTheLoai=TL3">Manga - Comic</a></li>
    <li><a href="DanhMucSP.html?maTheLoai=TL6">Siêu ưu đãi</a></li>
    <li><a href="TinTuc.html">Tin tức</a></li>
  </ul>
  <a class="nav-hotline" href="tel:+841900571595"><i class="fas fa-headset"></i> Hotline 1900 571 595</a>
</div></nav>`);
  };

  KD.footer = function () {
    document.write(`
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="f-brand">
      <img src="${A}IMG/banner/logo.png" alt="NXB Kim Đồng">
      <h3>NHÀ XUẤT BẢN KIM ĐỒNG</h3>
      <p>Giám đốc: Bùi Tuấn Nghĩa</p>
      <p>Số 55 Quang Trung, Nguyễn Du, Hai Bà Trưng, Hà Nội</p>
      <p><a href="tel:+841900571595">(+84) 1900571595</a></p>
      <p><a href="mailto:cskh_online@nxbkimdong.com.vn">cskh_online@nxbkimdong.com.vn</a></p>
    </div>
    <div>
      <h3>DỊCH VỤ</h3>
      <ul>
        <li><a href="https://nxbkimdong.com.vn/pages/dieu-khoan-dich-vu">Điều khoản sử dụng</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/chinh-sach-bao-mat">Chính sách bảo mật</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/lien-he">Liên hệ</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/he-thong-cua-hang">Hệ thống nhà sách</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/tra-cuu-don-hang-da-mua">Tra cứu đơn hàng</a></li>
      </ul>
    </div>
    <div>
      <h3>HỖ TRỢ</h3>
      <ul>
        <li><a href="https://nxbkimdong.com.vn/pages/huong-dan-dat-hang">Hướng dẫn đặt hàng</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/chinh-sach-doi-tra">Đổi trả - hoàn tiền</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/phuong-thuc-van-chuyen">Phương thức vận chuyển</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/phuong-thuc-thanh-toan">Phương thức thanh toán</a></li>
        <li><a href="https://nxbkimdong.com.vn/pages/chinh-sach-khach-hang-mua-si">Khách hàng mua sỉ</a></li>
      </ul>
    </div>
    <div>
      <h3>KẾT NỐI</h3>
      <div class="f-social">
        <a href="https://www.facebook.com/nxbkimdong" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="https://www.youtube.com/user/KimDongPublishingHou" target="_blank" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
        <a href="https://www.instagram.com/kimdongbooks/" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>
  <div class="copyrights">© 2021 NXB KIM ĐỒNG. Bảo lưu mọi quyền.</div>
</footer>`);
  };

  addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.mainnav');
    document.querySelector('.burger')?.addEventListener('click', () => nav.classList.toggle('open'));
    document.querySelector('.cat-btn')?.addEventListener('click', e =>
      e.currentTarget.parentElement.classList.toggle('open'));
    document.querySelector('.button-find')?.addEventListener('click', () => {
      const v = document.querySelector('.input-find').value;
      location.href = 'DanhMucSP.html?maTheLoai=get-all&q=' + encodeURIComponent(v);
    });
    // Giữ lại từ khóa đang tìm trong ô tìm kiếm
    const q = new URLSearchParams(location.search).get('q');
    if (q) document.querySelector('.input-find').value = q;
  });
})();
