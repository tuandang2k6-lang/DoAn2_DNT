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
            document.getElementById('nhanvien').style.display = 'none';
            document.getElementById('taikhoan').style.display = 'none';
            document.getElementById('thongke').style.display = 'none';
        }
    }
    else {
        window.location.href = "../Customer/DangNhap.html";
    }
}

document.querySelectorAll('.dangxuat').forEach(function (dx) {
    dx.addEventListener("click", function () {
        deleteCookie("adminToken");
        deleteCookie("adminUsername");
        deleteCookie("adminName");
        deleteCookie("adminRole");
        window.location.href = "../Customer/DangNhap.html";
    });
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