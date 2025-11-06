document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.querySelector(".signup-form");

    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirm-password").value.trim();
        const termsChecked = document.getElementById("terms").checked;

        // 1. Kiểm tra rỗng
        if (!fullname || !email || !phone || !password || !confirmPassword) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        // 2. Kiểm tra email hợp lệ
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Email không hợp lệ!");
            return;
        }

        // 3. Kiểm tra số điện thoại (10 số, bắt đầu bằng 0)
        const phoneRegex = /^0\d{9}$/;
        if (!phoneRegex.test(phone)) {
            alert("Số điện thoại không hợp lệ!");
            return;
        }

        // 4. Kiểm tra mật khẩu khớp
        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp!");
            return;
        }

        // 5. Kiểm tra đồng ý điều khoản
        if (!termsChecked) {
            alert("Bạn phải đồng ý với Điều khoản & Chính sách!");
            return;
        }

        // 6. Lưu thông tin vào localStorage (giả lập database)
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Kiểm tra email đã tồn tại chưa
        const userExists = users.some(user => user.email === email);
        if (userExists) {
            alert("Email này đã được đăng ký!");
            return;
        }

        users.push({ fullname, email, phone, password });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Đăng ký thành công! Vui lòng đăng nhập.");
        window.location.href = "http://127.0.0.1:5500/Food%20Wedsite/views/form/login/login.html";
    });
});
