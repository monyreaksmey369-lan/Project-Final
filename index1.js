let cartTotal = 0;
const cartCount = document.querySelector(".cart-count");

document.querySelectorAll(".menu").forEach(menu => {
  const plusBtn = menu.querySelector(".plus");
  const minusBtn = menu.querySelector(".minus");
  const qtySpan = menu.querySelector(".qty");

  let qty = 0;

  plusBtn.addEventListener("click", () => {
    qty++;
    cartTotal++;

    qtySpan.textContent = qty;
    cartCount.textContent = cartTotal;
  });

  minusBtn.addEventListener("click", () => {
    if (qty > 0) {
      qty--;
      cartTotal--;

      qtySpan.textContent = qty;
      cartCount.textContent = cartTotal;
    }
  });
});
function toggleDarkMode() {
    document.querySelector(".app").classList.toggle("dark");
    document.querySelector(".dark-mode").classList.toggle("dark");
    app.classList.add("dark");
  }

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

/* Handle + / - buttons */
document.querySelectorAll(".menu").forEach(menu => {
  const plus = menu.querySelector(".plus");
  const minus = menu.querySelector(".minus");
  const qtyEl = menu.querySelector(".qty");

  const id = menu.dataset.id || menu.querySelector("h4").innerText;
  const name = menu.querySelector("h4").innerText;
  const price = parseFloat(menu.querySelector(".star").innerText.replace("$", ""));
  const img = menu.querySelector("img").src;

  let qty = 0;

  plus.addEventListener("click", () => {
    qty++;
    qtyEl.textContent = qty;
    updateCart(id, name, price, img, qty);
  });

  minus.addEventListener("click", () => {
    if (qty > 0) {
      qty--;
      qtyEl.textContent = qty;
      updateCart(id, name, price, img, qty);
    }
  });
});

/* Update cart data */
function updateCart(id, name, price, img, qty) {
  const itemIndex = cart.findIndex(i => i.id === id);

  if (qty === 0) {
    if (itemIndex > -1) cart.splice(itemIndex, 1);
  } else {
    if (itemIndex > -1) {
      cart[itemIndex].qty = qty;
    } else {
      cart.push({ id, name, price, img, qty });
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

/* Update cart badge */
function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelector(".cart-count").innerText = count;
}

/* Go to cart page */
document.querySelector(".add-btn").addEventListener("click", () => {
  window.location.href = "cart.html";
});

/* Dark mode */
function toggleDarkMode() {
  document.querySelector(".app").classList.toggle("dark");
}



