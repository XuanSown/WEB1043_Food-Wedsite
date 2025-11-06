document.querySelector('.buy-btn').addEventListener('click', function(e) {
    e.preventDefault();
    // Lấy thông tin sản phẩm
    const name = document.querySelector('.product-details h1').innerText;
    const price = parseFloat(document.querySelector('.discount-price').innerText.replace('$', ''));
    const img = document.querySelector('.product-image img').src;

    // Tạo sản phẩm
    const product = {
        name: name,
        price: price,
        img: img,
        quantity: 1
    };

    // Lấy giỏ hàng từ localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Kiểm tra sản phẩm đã có chưa
    const index = cart.findIndex(item => item.name === name);
    if (index !== -1) {
        cart[index].quantity += 1;
    } else {
        cart.push(product);
    }
    // Lưu lại giỏ hàng
    localStorage.setItem('cart', JSON.stringify(cart));
    // Chuyển sang trang giỏ hàng
    window.location.href = "/Food Wedsite/views/shopping cart/index.html";
});