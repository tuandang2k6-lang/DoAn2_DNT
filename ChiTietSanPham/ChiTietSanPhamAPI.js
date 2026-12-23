function SetFile(fileName, container) {
    // Dùng chung nguồn ảnh với trang chủ
    container.setAttribute("src", anhTruyen(fileName));
    container.onerror = () => { container.onerror = null; container.src = "../../Asset/IMG/default-image.jpg"; };
}

function getTruyenByID() {
    const urlParams = new URLSearchParams(window.location.search);
    const maTruyen = urlParams.get('maTruyen');

    const url = `https://localhost:44366/api-nguoidung/ControllersTruyen/SearchByID/${maTruyen}`;

    fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.json())
        .then(truyen => {
            const t = truyen[0];
            const co = (v, macDinh = 'Đang cập nhật') => (v === undefined || v === null || v === '') ? macDinh : v;
            const tien = v => Number(v).toLocaleString('vi-VN') + 'đ';
            // Hình ảnh: đặt trước để các trường khác thiếu dữ liệu cũng không ảnh hưởng
            const anh = document.querySelector('.main-product-img');
            SetFile(t.anhTruyen, anh);
            anh.dataset.linkimg = t.anhTruyen;

            document.title = t.tenTruyen;
            document.querySelector('.theloai').innerHTML = t.tenTheLoai;
            document.querySelector('.theloai').href = `DanhMucSP.html?maTheLoai=${t.maTheLoai}`;
            document.querySelector('.namelink').innerHTML = t.tenTruyen;
            document.querySelector('.main-product-name').innerHTML = t.tenTruyen;
            document.querySelector('.main-product-giaban').innerHTML = tien(t.giaBan);
            // Chỉ hiện giá gốc / tiết kiệm khi thật sự có giá gốc cao hơn giá bán
            if (Number(t.giaGoc) > Number(t.giaBan)) {
                document.querySelector('.main-product-giagoc').innerHTML = tien(t.giaGoc);
                document.getElementById('tietkiem').innerHTML = `(Bạn đã tiết kiệm được ${tien(t.giaGoc - t.giaBan)})`;
            } else {
                document.querySelector('.main-product-giagoc').style.display = 'none';
                document.getElementById('tietkiem').style.display = 'none';
            }
            document.getElementById('isbn').innerHTML = co(t.isbn);
            document.getElementById('tacgia').innerHTML = co(t.tacGia);
            document.getElementById('doituong').innerHTML = co(t.doiTuong);
            document.getElementById('sotrang').innerHTML = co(t.soTrang);
            document.getElementById('dinhdang').innerHTML = co(t.dinhDang);
            document.getElementById('trongluong').innerHTML = co(t.trongLuong);
            document.getElementById('theloai').innerHTML = t.tenTheLoai;
            document.getElementById('theloai').href = `DanhMucSP.html?maTheLoai=${t.maTheLoai}`;
        })
        .catch(error => {
            console.log('Lỗi khi tìm kiếm truyện:', error);
        });
}

getTruyenByID();