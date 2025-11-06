function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.querySelector('.cart-container');
    if (!container) return;

    let html = `<h2>Giỏ hàng của bạn</h2>`;
    let total = 0;

    if (cart.length === 0) {
        html += `<p>Giỏ hàng trống!</p>`;
    } else {
        cart.forEach((item, idx) => {
            total += item.price * item.quantity;
            html += `
            <div class="cart-item">
                <div class="item">
                    <img src="${item.img}">
                    <div class="item-info">
                        <div class="shop-name">${item.name}</div>
                        <div class="price">${item.price}$</div>
                    </div>
                    <div class="quantity">
                        <button onclick="updateQuantity(${idx}, -1)">-</button>
                        <input type="number" min="1" value="${item.quantity}" onchange="changeQuantity(${idx}, this.value)">
                        <button onclick="updateQuantity(${idx}, 1)">+</button>
                    </div>
                    <button onclick="removeItem(${idx})" style="margin-left:10px;">Xóa</button>
                </div>
            </div>
            `;
        });
        html += `
        <div class="checkout">
            <strong>Tổng tiền: <span id="total">${total.toLocaleString()}$</span></strong>
            <button class="buy-btn" onclick="checkout()">Thanh toán</button>
        </div>
        `;
    }
    container.innerHTML = html;
}

// Xóa sản phẩm
function removeItem(idx) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(idx, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Thay đổi số lượng bằng nút
function updateQuantity(idx, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[idx].quantity += change;
    if (cart[idx].quantity < 1) cart[idx].quantity = 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Thay đổi số lượng bằng input
function changeQuantity(idx, value) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[idx].quantity = parseInt(value) > 0 ? parseInt(value) : 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Thanh toán
function checkout() {
    if (confirm("Bạn có chắc muốn thanh toán không?")) {
        // Hỏi phương thức thanh toán
        let method = prompt(
            "Chọn phương thức thanh toán:\n1. 💵 Tiền mặt\n2. 💳 Credit card\nNhập số 1 hoặc 2:",
            "1"
        );

        if (method === "1") {
            alert("Bạn đã chọn thanh toán bằng Tiền mặt 💵");
        } else if (method === "2") {
            alert("Bạn đã chọn thanh toán bằng Credit Card 💳");
        } else {
            alert("Phương thức thanh toán không hợp lệ. Vui lòng thử lại!");
            return;
        }

        // Xóa giỏ hàng sau khi chọn phương thức
        localStorage.removeItem('cart');
        alert("Thanh toán thành công!");
        renderCart();
    }
}

// Khi tải trang thì render giỏ hàng
document.addEventListener('DOMContentLoaded', renderCart);