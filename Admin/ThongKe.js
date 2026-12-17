function taoBieuDoTron(tenTruyen, doanhThu) {
    const bieuDoCtx = document.getElementById('pieChart').getContext('2d');

    if (window.bieuDoTron) {
        window.bieuDoTron.destroy();
    }

    window.bieuDoTron = new Chart(bieuDoCtx, {
        type: 'pie',
        data: {
            labels: tenTruyen,
            datasets: [{
                data: doanhThu,
                backgroundColor: ['#FF5733', '#33C3FF', '#FF9133', '#33FF57', '#FF33A1']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const index = tooltipItem.dataIndex;
                            return tenTruyen[index] + ': ' + tooltipItem.raw;
                        }
                    }
                }
            }
        }
    });
}

async function getDoanhThuTruyen(ngayBatDau, ngayKetThuc) {
    const url = `https://localhost:44366/api/ControllersTruyen/GetTop5DoanhThuTruyen?NgayBatDau=${encodeURIComponent(ngayBatDau)}&NgayKetThuc=${encodeURIComponent(ngayKetThuc)}`;
    try {
        const response = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${getCookie("adminToken")}`
            }
        });
        const data = await response.json();

        if (data.length > 0) {
            const tenTruyen = [];
            const doanhThu = [];

            data.forEach(function (item) {
                tenTruyen.push(item.tenTruyen);
                doanhThu.push(item.doanhThu);
            });

            taoBieuDoTron(tenTruyen, doanhThu);
        } else {
            alert("Không có dữ liệu cho khoảng thời gian này (Doanh thu).");
        }
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
        alert("Đã có lỗi xảy ra khi lấy dữ liệu.");
    }
}

function taoBieuDoCot(tenTheLoai, soLuong) {
    const bieuDoCtx = document.getElementById('barChart').getContext('2d');

    if (window.bieuDoCot) {
        window.bieuDoCot.destroy();
    }

    window.bieuDoCot = new Chart(bieuDoCtx, {
        type: 'bar',
        data: {
            labels: tenTheLoai,
            datasets: [{
                label: 'Doanh Thu',
                data: soLuong,
                backgroundColor: ['#FF5733', '#33C3FF', '#FF9133', '#33FF57', '#FF33A1'],
                borderColor: '#000000',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function (tooltipItem) {
                            const index = tooltipItem.dataIndex;
                            const soLuongValue = tooltipItem.raw;
                            return [
                                `Tên thể loại: ${tenTheLoai[index]}`,
                                `Số lượng: ${soLuongValue.toLocaleString()} quyển`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        beginAtZero: true
                    }
                }
            }
        }
    });
}

async function getTheLoaiMuaNhieu(ngayBatDau, ngayKetThuc) {
    const url = `https://localhost:44366/api/ControllersTheLoai/Get-Top5TheLoai?NgayBatDau=${encodeURIComponent(ngayBatDau)}&NgayKetThuc=${encodeURIComponent(ngayKetThuc)}`;
    try {
        const response = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${getCookie("adminToken")}`
            }
        });
        const data = await response.json();

        if (data.length > 0) {
            const tenTheLoai = [];
            const soLuong = [];

            // Dùng forEach thay vì map
            data.forEach(function (item) {
                tenTheLoai.push(item.tenTheLoai);
                soLuong.push(item.soLuong);
            });

            taoBieuDoCot(tenTheLoai, soLuong); // Vẽ biểu đồ cột
        } else {
            alert("Không có dữ liệu cho khoảng thời gian này (Thể loại).");
        }
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
        alert("Đã có lỗi xảy ra khi lấy dữ liệu.");
    }
}

document.getElementById('dateForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const ngayBatDau = document.getElementById('startDate').value;
    const ngayKetThuc = document.getElementById('endDate').value;

    getDoanhThuTruyen(ngayBatDau, ngayKetThuc);

    getTheLoaiMuaNhieu(ngayBatDau, ngayKetThuc);
});
