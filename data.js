// Thay cho server: mọi dữ liệu nằm trong localStorage của trình duyệt
(() => {
const nhom = [['sachmoi','Sách mới',5,'sachmoi'],['combo','Combo',5,'combo'],['wings_book','Sách chữ',5,'wings_book'],['manga_comic','Manga',6,'manga_comic_'],['doraemon','Truyện thiếu nhi',5,'doraemon'],['thangsachkimdong','Tháng sách',5,'thangsachkimdong'],['mua1tang1','Ưu đãi',5,'mua1tang1_']];
const lay = k => JSON.parse(localStorage.getItem('db_' + k));
const ghi = (k, v) => localStorage.setItem('db_' + k, JSON.stringify(v));
if (!lay('Truyen')) {
  ghi('TheLoai', nhom.map((n, i) => ({ maTheLoai: 'TL' + i, tenTheLoai: n[1], moTa: '' })));
  ghi('Truyen', nhom.flatMap((n, i) => Array.from({ length: n[2] }, (_, j) => ({
    maTruyen: `T${i}${j}`, tenTruyen: `${n[1]} tập ${j + 1}`, maTheLoai: 'TL' + i, tenTheLoai: n[1],
    anhTruyen: `${n[0]}/${n[3]}${j + 1}.jpg`, giaBan: 25000 + i * 5000 + j * 1000, soLuong: 50, moTa: 'Đang cập nhật' }))));
  ghi('TaiKhoan', [{ taiKhoan: 'admin', matKhau: 'admin123', tenNguoiDung: 'Quản trị', quyen: 'Admin', email: 'admin@example.com' }]);
  ghi('GiamGia', [{ maGiamGia: 'GIAM10', phanTramGiamGia: 10, ngayBatDau: '2026-01-01', ngayKetThuc: '2027-12-31' }]);
  ['NhanVien', 'KhachHang', 'DonHang', 'GioHang'].forEach(k => ghi(k, []));
}
const khoa = k => k === 'TaiKhoan' ? 'taiKhoan' : 'ma' + k;
function xuLy(url, o) {
  const p = new URL(url).pathname.split('/').map(decodeURIComponent);
  const i = p.findIndex(x => x.startsWith('Controllers'));
  const k = p[i].slice(11), viec = p[i + 1], id = p[i + 2];
  const b = typeof o.body === 'string' ? JSON.parse(o.body) : o.body;
  const ds = lay(k) || [], id_ = khoa(k);
  const tk = () => lay('TaiKhoan').find(x => x.taiKhoan === b.taiKhoan && x.matKhau === b.matKhau);
  if (viec === 'DangNhapUser') return !!tk();
  if (viec === 'DangNhapAdmin' || viec === 'AutoAuth') {
    const u = viec === 'AutoAuth' ? lay('TaiKhoan').find(x => x.taiKhoan === id) : tk();
    return u && ['Admin', 'Nhân viên'].includes(u.quyen) ? { ...u, token: u.taiKhoan } : null;
  }
  // Chỉ có một tài khoản admin cố định: không tạo thêm, không sửa, không xóa
  if (k === 'TaiKhoan' && ((b && (b.quyen === 'Admin' || b.taiKhoan === 'admin')) || (viec === 'Delete' && id === 'admin'))) return null;
  if (k === 'TaiKhoan' && viec === 'Create' && ds.some(x => x.taiKhoan === b.taiKhoan)) return null;
  if (viec === 'Get-All') return ds;
  if (viec.startsWith('Get-Email')) return lay('TaiKhoan');
  if (viec === 'Get-MaKhachHang' || viec === 'GetNameByUser') {
    const u = lay('TaiKhoan').find(x => x.taiKhoan === id) || {};
    return [{ ...u, maKhachHang: id, tenKhachHang: u.tenKhachHang || u.tenNguoiDung || id }];
  }
  if (viec === 'SearchByID') return ds.filter(x => x[id_] === id);
  if (viec === 'Search') return ds.filter(x => !id || JSON.stringify(x).toLowerCase().includes(id.toLowerCase()));
  if (viec === 'Get-CTDonHangByID') return (ds.find(x => String(x.maDonHang) === id) || {}).listjson_chitiet || [];
  if (viec === 'ApplyMaGiamGia') return ds.filter(x => x.maGiamGia === id);
  if (viec === 'GetGioHangByUser') return ds.filter(x => x.maKhachHang === id || x.taiKhoan === id);
  if (viec === 'Create') {
    if (!b[id_]) b[id_] = k + Date.now();
    ghi(k, [...ds, b]);
    if (k === 'TaiKhoan' && b.quyen === 'Nhân viên')
      ghi('NhanVien', [...lay('NhanVien'), { maNhanVien: 'NV' + Date.now(), tenNhanVien: b.tenNguoiDung, gioiTinh: '', queQuan: '', soDienThoai: '', email: b.email || '', taiKhoan: b.taiKhoan }]);
    else if (k === 'TaiKhoan') ghi('KhachHang', [...lay('KhachHang'), { ...b, maKhachHang: b.taiKhoan }]);
    return true;
  }
  if (viec === 'Update') {
    if (k === 'DonHang' && b.maNhanVienXuLyDonHang) {
      const nv = lay('NhanVien').find(x => x.maNhanVien === b.maNhanVienXuLyDonHang);
      if (nv) b.tenNhanVien = nv.tenNhanVien;
    }
    ghi(k, ds.map(x => x[id_] == b[id_] ? { ...x, ...b } : x));
    return true;
  }
  if (viec === 'Delete') {
    ghi(k, ds.filter(x => String(x[id_]) !== id));
    if (k === 'TaiKhoan') ['NhanVien', 'KhachHang'].forEach(t => ghi(t, lay(t).filter(x => x.taiKhoan !== id && x.maKhachHang !== id)));
    return true;
  }
  return [];
}
const goc = window.fetch, taoURL = URL.createObjectURL.bind(URL);
URL.createObjectURL = x => x && x.duongDan ? x.duongDan : taoURL(x);
const anh = f => localStorage.getItem('anh_' + f) || '../../Asset/IMG/' + f;
window.fetch = async (url, o = {}) => {
  url = String(url);
  if (!url.includes('localhost:443')) return goc(url, o);
  if (url.includes('get-poster/')) {
    const f = decodeURIComponent(url.split('get-poster/')[1]);
    return { ok: true, status: 200, blob: async () => ({ duongDan: anh(f) }) };
  }
  if (url.includes('UploadImage')) {
    const file = [...o.body.values()][0];
    const r = new FileReader();
    await new Promise(xong => { r.onload = xong; r.readAsDataURL(file); });
    localStorage.setItem('anh_' + file.name, r.result);
    return { ok: true, status: 200, json: async () => ({ fileName: file.name, filePath: file.name }), text: async () => file.name };
  }
  const d = xuLy(url, o);
  return { ok: d !== null, status: d === null ? 401 : 200, json: async () => d, text: async () => JSON.stringify(d) };
};
window.anhTruyen = anh;
// Tên file ảnh của một sản phẩm trong giỏ: nếu giỏ cũ bị thiếu/"undefined" thì lấy lại từ danh sách truyện
window.tenAnhSP = (ma, f) => (f && f !== 'undefined' && f !== 'null') ? f
  : ((lay('Truyen') || []).find(x => x.maTruyen === ma) || {}).anhTruyen || 'default-image.jpg';
})();

// ===== Phân quyền theo biểu đồ use case =====
(() => {
  // Mở bằng file:// thì trình duyệt không lưu cookie, nên lưu tạm vào localStorage
  if (location.protocol === 'file:') {
    const doc = () => JSON.parse(localStorage.getItem('cookie_gia') || '{}');
    Object.defineProperty(document, 'cookie', {
      get: () => Object.entries(doc()).map(([k, v]) => k + '=' + v).join('; '),
      set: s => {
        const [cap, ...them] = s.split(';'), i = cap.indexOf('='), c = doc();
        const k = cap.slice(0, i).trim(), v = cap.slice(i + 1);
        const het = them.find(x => x.trim().toLowerCase().startsWith('expires='));
        if (!v || (het && new Date(het.split('=')[1]) < new Date())) delete c[k]; else c[k] = v;
        localStorage.setItem('cookie_gia', JSON.stringify(c));
      }
    });
  }
  const tk = JSON.parse(localStorage.getItem('db_TaiKhoan'));
  if (!tk.some(x => x.taiKhoan === 'nhanvien'))
    localStorage.setItem('db_TaiKhoan', JSON.stringify([...tk, { taiKhoan: 'nhanvien', matKhau: 'nv123456', tenNguoiDung: 'Nhân viên', quyen: 'Nhân viên', email: 'nv@example.com' }]));
  {
    const dsTK = JSON.parse(localStorage.getItem('db_TaiKhoan')), dsNV = JSON.parse(localStorage.getItem('db_NhanVien')) || [];
    const thieu = dsTK.filter(t => t.quyen === 'Nhân viên' && !dsNV.some(n => n.taiKhoan === t.taiKhoan));
    if (thieu.length) localStorage.setItem('db_NhanVien', JSON.stringify([...dsNV, ...thieu.map(t => ({
      maNhanVien: 'NV' + t.taiKhoan, tenNhanVien: t.tenNguoiDung, gioiTinh: '', queQuan: '', soDienThoai: '', email: t.email || '', taiKhoan: t.taiKhoan }))]));
  }
  const trang = location.pathname.split('/').pop();
  const laNV = decodeURIComponent((document.cookie.match(/adminRole=([^;]*)/) || [])[1] || '') === 'Nhân viên';
  if (location.pathname.includes('/Admin/') && laNV && ['TaiKhoan.html', 'NhanVien.html', 'ThongKe.html'].includes(trang)) {
    alert('Chỉ Quản lý được dùng chức năng này'); location.replace('TrangChu.html');
  }
  const vai = (document.cookie.match(/adminRole=([^;]*)/) || [])[1];
  if (location.pathname.includes('/Admin/') && vai && !['Admin', 'Nhân viên'].includes(decodeURIComponent(vai))) {
    ['adminToken', 'adminUsername', 'adminName', 'adminRole'].forEach(t => document.cookie = t + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/');
    location.replace('../Customer/TrangChu.html');
  }
  const user = localStorage.getItem('userLogin');
  if (trang === 'ThanhToan.html' && !user) location.replace('DangNhap.html');
  if (location.pathname.includes('/Customer/') && user && trang !== 'DonHangCuaToi.html')
    addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('beforeend',
      '<a href="DonHangCuaToi.html" style="position:fixed;right:16px;bottom:16px;background:#c62828;color:#fff;padding:12px;border-radius:6px;z-index:99">Theo dõi đơn hàng</a>'));
})();
