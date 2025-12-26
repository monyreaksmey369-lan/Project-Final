let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Update cart count */
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.querySelector(".cart-count");
  if (badge) badge.innerText = count;
}

/* Update total price */
function updateTotalPrice() {
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
  });

  const totalEl = document.querySelector(".total-price");
  if (totalEl) {
    totalEl.innerText = "Total: $" + total.toFixed(2);
  }
}

/* Update cart */
function updateCart(id, name, price, img, qty) {
  const index = cart.findIndex(item => item.id === id);

  if (qty === 0) {
    if (index > -1) cart.splice(index, 1);
  } else {
    if (index > -1) {
      cart[index].qty = qty;
    } else {
      cart.push({ id, name, price, img, qty });
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  updateTotalPrice();
}

/* Menu buttons */
document.querySelectorAll(".menu").forEach(menu => {
  const plus = menu.querySelector(".plus");
  const minus = menu.querySelector(".minus");
  const qtyEl = menu.querySelector(".qty");

  const id = menu.dataset.id || menu.querySelector("h4").innerText;
  const name = menu.querySelector("h4").innerText;
  const price = parseFloat(
    menu.querySelector(".star").innerText.replace("$", "").trim()
  );
  const img = menu.querySelector("img").src;

  let qty = 0;

  const saved = cart.find(item => item.id === id);
  if (saved) {
    qty = saved.qty;
    qtyEl.innerText = qty;
  }

  plus.addEventListener("click", () => {
    qty++;
    qtyEl.innerText = qty;
    updateCart(id, name, price, img, qty);
  });

  minus.addEventListener("click", () => {
    if (qty > 0) {
      qty--;
      qtyEl.innerText = qty;
      updateCart(id, name, price, img, qty);
    }
  });
});

/* Page load */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateTotalPrice();
});

/* Cart button */
document.querySelector(".add-btn").addEventListener("click", () => {
  window.location.href = "cart.html";
});

/* Dark mode */
function toggleDarkMode() {
  document.querySelector(".app").classList.toggle("dark");
}
