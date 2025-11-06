//Login
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".login-form");

  // Tài khoản mẫu (bạn có thể thay bằng dữ liệu từ server)
  const userData = {
    email: "test@gmail.com",
    password: "123456",

    email: "tranxuanson9423@gmail.com",
    password: "123",

    email: "son@gmail.com",
    password: "123"
  };

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Ngăn load lại trang

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Kiểm tra rỗng
    if (email === "" || password === "") {
      alert("Vui lòng nhập đầy đủ Email và Mật khẩu!");
      return;
    }

    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Email không hợp lệ!");
      return;
    }

    // Giả lập kiểm tra đăng nhập
    if (email === userData.email && password === userData.password) {
      alert("Đăng nhập thành công!");
      // Lưu trạng thái đăng nhập vào localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      // Chuyển hướng sang trang chính
      window.location.href = "/Food Wedsite/index.html";
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  });
});