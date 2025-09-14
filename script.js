
  const hamburger = document.querySelector(".hamburger");
  const navList = document.querySelector(".nav-list");
  const closeBtn = document.querySelector(".close");

  // Open menu
  hamburger.addEventListener("click", () => {
    navList.classList.toggle("active");
  });

  // Close button inside menu
  closeBtn.addEventListener("click", () => {
    navList.classList.remove("active");
  });


let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCarts(productNames, prices, images) {
    const existingItem = cart.find(item => item.name === productNames);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productNames, price: prices, image: images, quantity: 1 });
    }

    saveCart();
     updateCartCount();
    alert(`${productNames} added to cart!`);
}
function updateCartCount() {
  const countSpan = document.getElementById("cart-count");
  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
  });

  if (countSpan) {
    countSpan.textContent = totalItems;
    countSpan.style.display = totalItems > 0 ? 'inline-block' : 'none';
  }
}