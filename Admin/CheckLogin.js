function checkLogin() {
    const adminToken = getCookie("adminToken");
    const adminName = getCookie("adminName");
    const adminRole = getCookie("adminRole");

    window.setInterval(function () {
        autoLogin();
    }, 3600000) //60 phút

    if (adminToken) {
        document.getElementById('NameUserLogin').innerHTML = adminName;
        document.getElementById('QuyenUserLogin').innerHTML = adminRole;

        if (adminRole === 'Nhân viên') {
            // Ẩn các mục chỉ dành cho Quản lý (trang nào thiếu phần tử thì bỏ qua)
            ['nhanvien', 'taikhoan', 'thongke'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.display = 'none';
            });
            document.querySelectorAll('a[href$="NhanVien.html"], a[href$="TaiKhoan.html"], a[href$="ThongKe.html"]')
                .forEach(a => a.style.display = 'none');
        }
    }
    else {
        window.location.href = "../Customer/DangNhap.html";
    }
}

// Đăng xuất: bắt sự kiện trên toàn trang nên nút nào có class .dangxuat (PC hoặc mobile) cũng dùng được
document.addEventListener('click', function (e) {
    if (!e.target.closest('.dangxuat')) return;
    e.preventDefault();
    ["adminToken", "adminUsername", "adminName", "adminRole"].forEach(deleteCookie);
    localStorage.removeItem("userLogin");
    window.location.href = "../Customer/DangNhap.html";
});

function autoLogin() {
    const url = `https://localhost:44383/api/ControllersTaiKhoan/AutoAuth/${getCookie("adminToken")}`;
    fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getCookie("adminToken")}`
        }
    })
        .then(response => {
            if (!response.ok) {
                alert('Phiên đăng nhập đã hết hạn!');
                return;
            }
            return response.json();
        })
        .then(data => {
            if (data) {
                console.log(data);
                setCookie("adminToken", data.newToken, 61);
                setCookie("adminUsername", data.userName, 61);
                setCookie("adminName", data.displayName, 61);
                setCookie("adminRole", data.role, 61);
            }
        })
        .catch(error => {
            console.error('Lỗi khi đăng nhập:', error);
            alert('Có lỗi xảy ra trong quá trình đăng nhập, vui lòng thử lại!');
        });

}

checkLogin();