//Icon search
document.addEventListener("DOMContentLoaded", () => {
  const searchIcon = document.getElementById("searchIcon");
  const searchBox = document.getElementById("searchBox");
  const clearBtn = document.getElementById("clearSearch");
  const searchInput = document.getElementById("searchInput");

  searchIcon.addEventListener("click", () => {
    searchBox.style.display =
      searchBox.style.display === "flex" ? "none" : "flex";
    searchInput.focus();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchInput.focus();
  });
});


// Slider js
window.addEventListener("load", function () {
  const slider = document.querySelector(".slider");
  const sliderMain = document.querySelector(".slider-main");
  const sliderItems = document.querySelectorAll(".slider-item");
  const sliderDots = document.querySelectorAll(".slider-dot-item");
  const nextBtn = document.querySelector(".slider-next");
  const prevBtn = document.querySelector(".slider-prev");
  const sliderItemWidth = sliderItems[0].offsetWidth;
  const sliderLength = sliderItems.length;
  let possitionX = 0;
  let index = 0;

  nextBtn.addEventListener("click", function () {
    handleChangeSlider(1);
  });
  prevBtn.addEventListener("click", function () {
    handleChangeSlider(-1);
  });

  function handleChangeSlider(direction) {
    if (direction === 1) {

      if (index >= sliderLength - 1) {
        index = sliderLength - 1;
        return;
      }
      possitionX -= sliderItemWidth;
      sliderMain.style = `transform : translateX(${possitionX}px)`;
      index++;
    } else if (direction === -1) {

      if (index <= 0) {
        index = 0;
        return;
      }
      possitionX += sliderItemWidth;
      sliderMain.style = `transform : translateX(${possitionX}px)`;
      index--;
    }
    [...sliderDots].forEach((el) => el.classList.remove("active"));
    sliderDots[index].classList.add("active");
  }

  [...sliderDots].forEach((item) => {
    item.addEventListener("click", function (e) {
      [...sliderDots].forEach((el) => el.classList.remove("active"));
      e.target.classList.add("active");
      const sliderIndex = parseInt(e.target.dataset.index);
      index = sliderIndex;
      console.log(index);
      possitionX = -1 * index * sliderItemWidth;
      sliderMain.style = `transform : translateX(${possitionX}px)`;
    });
  });
});


// Order Now js
function submitOrder() {
  // Lấy dữ liệu từ các input
  const name = document.querySelector('input[name="name"]').value;
  const email = document.querySelector('input[name="email"]').value;
  const number = document.querySelector('input[name="number"]').value;
  const quantity = document.querySelector('input[name="quantity"]').value;
  const order = document.querySelector('input[name="order"]').value;
  const address = document.querySelector('input[name="address"]').value;

  // Kiểm tra xem người dùng đã nhập đầy đủ chưa
  if (!name || !email || !number || !quantity || !order || !address) {
    alert("Please fill in all fields.");
    return;
  }

  // Tạo nội dung hiển thị
  const message =
    `✅ Order Confirmation:\n\n` +
    `👤 Name: ${name}\n` +
    `📧 Email: ${email}\n` +
    `📞 Phone: ${number}\n` +
    `🍽️ Order: ${order} (x${quantity})\n` +
    `🏠 Address: ${address}`;

  // Hiển thị alert
  alert(message);
}
