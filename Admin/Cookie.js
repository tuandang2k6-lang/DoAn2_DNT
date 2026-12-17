function setCookie(name, value, munites) {
    // document.cookie = "name=value; expires=Thu, 18 Dec 2025 12:00:00 UTC; path=/"; đây là cấu trúc mẫu của cookie
    let expires = "";
    if (munites) {
        const date = new Date();
        date.setTime(date.getTime() + (munites * 60 * 1000));
        expires = "; expires=" + date.toUTCString(); //định dạng theo chuẩn utc
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    const nameCheck = name + "="; //tạo chuỗi cookie cần tìm, vd như "adminToken="
    const cookies = document.cookie.split(';'); //tách tất cả các cookie thành 1 mảng

    for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i].trim();
        if (c.indexOf(nameCheck) === 0) {
            return c.substring(nameCheck.length, c.length)
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Tue, 21 Sep 2004 00:00:00 UTC; path=/`;
}
