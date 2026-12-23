const adminLogin = getCookie("adminUsername");
let danhSachTaiKhoan = [];

function getDataFromAPI() {
    const url = "https://localhost:44366/api/ControllersTaiKhoan/Get-All";
    fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getCookie("adminToken")}`
        }
    }).then(response => response.json())
        .then(data => {
            danhSachTaiKhoan = data;
            getAllTaiKhoan();
        })
        .catch(error => {
            console.log('Lỗi khi lấy danh sách tài khoản từ API:', error);
        });
}

function getAllTaiKhoan() {
    const tbody = document.querySelector('#BangTaiKhoan tbody');
    tbody.innerHTML = '';

    danhSachTaiKhoan.forEach((taikhoan, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${taikhoan.tenNguoiDung}</td>
            <td>${taikhoan.taiKhoan}</td>
            <td>${taikhoan.quyen}</td>
            <td>
                <div class="flex-center">
                    <button onclick="deleteTaiKhoan(${index})">
                        <i class="fas fa-trash-alt" style="color: #D51C24;"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function deleteTaiKhoan(index) {
    if (confirm('Bạn có chắc muốn xóa tài khoản này?')) {
        const taikhoan = danhSachTaiKhoan[index].taiKhoan;
        if (taikhoan === adminLogin) {
            alert("Đây là tài khoản bạn đang sử dụng, không thể xoá!");
            return;
        }
        const url = `https://localhost:44366/api/ControllersTaiKhoan/Delete/${taikhoan}`;

        fetch(url, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getCookie("adminToken")}`
            }
        })
            .then(response => {
                if (response.ok) {
                    window.location.reload();
                    alert('Xoá thông tin tài khoản thành công!');

                } else {
                    console.log('Lỗi khi xóa tài khoản');
                    alert('Xoá thông tin tài khoản thất bại!');
                }
            })
            .catch(error => {
                console.log(`Lỗi khi xóa tài khoản: ${taikhoan}`, error);
                alert('Có lỗi xảy ra trong quá trình xóa, vui lòng thử lại!');
            });
    }
}

function getTaiKhoanByName() {
    const search = document.getElementById('searchInput').value.trim();

    if (search === '') {
        getDataFromAPI();
        return;
    }

    const url = `https://localhost:44366/api/ControllersTaiKhoan/Search/${search}`;

    fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getCookie("adminToken")}`
        }
    })
        .then(response => response.json())
        .then(data => {
            danhSachTaiKhoan = data;
            getAllTaiKhoan();
        })
        .catch(error => {
            console.log('Lỗi khi tìm kiếm tài khoản:', error);
        });
}

getDataFromAPI()

// ===== Thêm tài khoản nhân viên =====
const hopThem = document.getElementById('dialogThemTK');
document.getElementById('btnThemTK').addEventListener('click', () => {
    document.getElementById('formThemTK').reset();
    hopThem.showModal();
});
document.getElementById('btnHuyTK').addEventListener('click', () => hopThem.close());

document.getElementById('formThemTK').addEventListener('submit', async (e) => {
    e.preventDefault();
    const tenNguoiDung = document.getElementById('tkTen').value.trim();
    const taiKhoan = document.getElementById('tkTaiKhoan').value.trim();
    const matKhau = document.getElementById('tkMatKhau').value;
    const email = document.getElementById('tkEmail').value.trim();

    if (!/^[A-Za-z0-9_.]{4,}$/.test(taiKhoan)) {
        alert('Tài khoản tối thiểu 4 ký tự, chỉ gồm chữ không dấu, số, dấu . hoặc _');
        return;
    }
    if (matKhau.length < 6) {
        alert('Mật khẩu tối thiểu 6 ký tự!');
        return;
    }
    try {
        const response = await fetch('https://localhost:44383/api/ControllersTaiKhoan/Create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getCookie("adminToken")}`
            },
            body: JSON.stringify({ taiKhoan, matKhau, tenNguoiDung, email, quyen: 'Nhân viên' })
        });
        if (response.ok) {
            hopThem.close();
            alert('Đã tạo tài khoản nhân viên! Nhân viên đăng nhập bằng tài khoản và mật khẩu vừa tạo.');
            getDataFromAPI();
        } else {
            alert('Tạo tài khoản thất bại: tài khoản đã tồn tại hoặc không hợp lệ!');
        }
    } catch (error) {
        console.log('Lỗi khi tạo tài khoản:', error);
        alert('Có lỗi xảy ra, vui lòng thử lại!');
    }
});
