class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
    this.init();
  }

  init() {
    this.updateCartCount();
    this.waitForAppManager();
  }

  waitForAppManager() {
    if (window.appManager) {
      this.appManager = window.appManager;
    } else {
      setTimeout(() => this.waitForAppManager(), 50);
    }
  }

  getCurrentUser() {
    return window.appManager ? window.appManager.getCurrentUser() : "guest";
  }

  loadCart() {
    const currentUser = this.getCurrentUser();
    if (!currentUser || currentUser === "guest") {
      return [];
    }
    const allCarts = JSON.parse(localStorage.getItem("marasoft_cart") || "{}");
    return allCarts[currentUser] || [];
  }

  saveCart() {
    const currentUser = this.getCurrentUser();
    if (!currentUser || currentUser === "guest") {
      return;
    }
    const allCarts = JSON.parse(localStorage.getItem("marasoft_cart") || "{}");
    allCarts[currentUser] = this.cart;
    localStorage.setItem("marasoft_cart", JSON.stringify(allCarts));

    document.dispatchEvent(
      new CustomEvent("cartUpdated", {
        detail: { cart: this.cart, user: currentUser },
      })
    );
  }

  addToCart(product) {
    const currentUser = this.getCurrentUser();
    if (!currentUser || currentUser === "guest" || currentUser === "User") {
      this.showTopNotification("Please log in to add items to cart", "error");
      return;
    }

    const existingItem = this.cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
      this.showTopNotification("✔ Product added successfully", "success");
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        quantity: 1,
        addedAt: new Date().toISOString(),
      });
      this.showTopNotification("✔ Product added successfully", "success");
    }

    this.saveCart();
    this.updateCartCount();
    this.updateProductButtons();
  }

  removeFromCart(productId) {
    const currentUser = this.getCurrentUser();
    if (!currentUser || currentUser === "guest") {
      return;
    }

    const existingItem = this.cart.find((item) => item.id === productId);

    if (existingItem) {
      if (existingItem.quantity > 1) {
        existingItem.quantity--;
        this.showTopNotification("✔ Item quantity has been updated", "success");
      } else {
        this.cart = this.cart.filter((item) => item.id !== productId);
        this.showTopNotification(
          "✔ Product was removed from cart successfully",
          "success"
        );
      }
    }

    this.saveCart();
    this.updateCartCount();
    this.updateProductButtons();
  }

  updateCartCount() {
    const countElements = document.querySelectorAll(".cart-count");
    if (countElements.length > 0) {
      const totalItems = this.cart.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
      );
      countElements.forEach((element) => {
        element.textContent = totalItems;
      });
    }
  }

  updateProductButtons() {
    document.querySelectorAll(".product-card").forEach((card) => {
      const productId = parseInt(card.dataset.productId);
      const cartItem = this.cart.find((item) => item.id === productId);
      const button = card.querySelector(".add-to-cart-btn");

      if (cartItem && button) {
        button.classList.add("in-cart");
        button.innerHTML = `
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="event.stopPropagation(); window.shoppingCart.removeFromCart(${productId})">-</button>
            <span class="quantity-display">${cartItem.quantity || 1}</span>
            <button class="quantity-btn" onclick="event.stopPropagation(); window.shoppingCart.addToCartFromButton(${productId})">+</button>
          </div>
        `;
      } else if (button) {
        button.classList.remove("in-cart");
        button.innerHTML = "Add to Cart";
      }
    });
  }

  addToCartFromButton(productId) {
    const productCard = document.querySelector(
      `[data-product-id="${productId}"]`
    );
    if (productCard && window.productManager) {
      const product = window.productManager.products.find(
        (p) => p.id === productId
      );
      if (product) {
        const cartItem = {
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: `₦${product.price.toLocaleString()}`,
          image: product.thumbnailUrl,
        };
        this.addToCart(cartItem);
      }
    }
  }

  showTopNotification(message, type = "success") {
    const notification =
      document.getElementById("top-notification") ||
      this.createTopNotification();

    notification.className = `top-notification ${type}`;
    notification.textContent = message;
    notification.classList.add("show");

    setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  }

  createTopNotification() {
    const notification = document.createElement("div");
    notification.id = "top-notification";
    notification.className = "top-notification";
    document.body.appendChild(notification);
    return notification;
  }

  showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = "notification";
    if (type === "error") {
      notification.style.background = "var(--error-color)";
    } else if (type === "warning") {
      notification.style.background = "var(--warning-color)";
    } else {
      notification.style.background = "var(--success-color)";
    }
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 100);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
  }

  showLoginNotification(username) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.style.background = "var(--success-color)";
    notification.textContent = `Welcome back, ${username}!`;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 100);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
  }

  showSignupNotification(username) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.style.background = "var(--success-color)";
    notification.textContent = `Welcome to Marasoft Store, ${username}!`;

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 100);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
  }

  refreshCartFromStorage() {
    this.cart = this.loadCart();
    this.updateCartCount();
    this.updateProductButtons();
  }
}

let shoppingCart;

document.addEventListener("DOMContentLoaded", () => {
  shoppingCart = new ShoppingCart();
  window.shoppingCart = shoppingCart;
});
