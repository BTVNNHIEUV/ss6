const USERNAME = "admin";
const PASSWORD = "12345";
let attempts = 0;
let loggedIn = false;
while (attempts < 3) {
    let user = prompt("Nhập tài khoản:");
    let pass = prompt("Nhập mật khẩu:");
    if (user === USERNAME && pass === PASSWORD) {
        console.log("Đăng nhập thành công");
        loggedIn = true;
        break;
    } else {
        attempts++;
        console.log(`Sai thông tin (${attempts}/3)`);
    }
}
if (!loggedIn) {
    console.log("Tài khoản đã bị khóa");
} else {
    let libraries = ["Toán", "Văn", "Anh"];
    let choice;
    do {
        choice = prompt(`
========= MENU =========
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát
========================
Chọn (1-7):
        `);
        switch (choice) {
            case "1":
                let input = prompt("Nhập tên sách (cách nhau bằng dấu phẩy):");
                let books = input.split(",");
                let count = 0;
                for (let i = 0; i < books.length; i++) {
                    let book = books[i].trim();
                    if (book !== "") {
                        libraries.push(book);
                        count++;
                    }
                }
                console.log(`Đã thêm ${count} sách`);
                break;
            case "2":
                console.log("Danh sách sách:");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i + 1}. ${libraries[i]}`);
                }
                break;
            case "3":
                let find = prompt("Nhập tên sách cần tìm:");
                let found = -1;
                for (let i = 0; i < libraries.length; i++) {
                    if (libraries[i] === find) {
                        found = i;
                        break;
                    }
                }
                if (found !== -1) {
                    console.log(`Sách "${find}" được tìm thấy tại vị trí ${found}`);
                } else {
                    console.log("Không tìm thấy");
                }
                break;
            case "4":
                let oldName = prompt("Nhập tên sách cần sửa:");
                let pos = -1;
                for (let i = 0; i < libraries.length; i++) {
                    if (libraries[i] === oldName) {
                        pos = i;
                        break;
                    }
                }
                if (pos !== -1) {
                    let newName = prompt("Nhập tên mới:");
                    libraries[pos] = newName;
                    console.log("Cập nhật thành công");
                } else {
                    console.log("Sách không tồn tại");
                }
                break;
            case "5":
                let reversed = [];
                for (let i = libraries.length - 1; i >= 0; i--) {
                    reversed.push(libraries[i]);
                }
                libraries = reversed;
                console.log("Danh sách sau khi đảo:");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i}: ${libraries[i]}`);
                }
                break;
            case "6":
                let branch = ["Sách Kỹ Năng", "Truyện Tranh"];
                for (let i = 0; i < branch.length; i++) {
                    libraries.push(branch[i]);
                }
                console.log("Đã gộp kho sách thành công");
                break;
            case "7":
                console.log("Hẹn gặp lại!");
                break;
            default:
                console.log("Lựa chọn không hợp lệ");
        }
    } while (choice !== "7");
}
