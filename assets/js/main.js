class ShoppingCart {
  constructor() {
    this.cart = this.loadCart();
    this.init();
  }

  init() {
    this.updateCartCount();
  }

  loadCart() {
    const saved = localStorage.getItem("marasoft_cart");
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem("marasoft_cart", JSON.stringify(this.cart));
  }

  addToCart(product) {
    this.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      addedAt: new Date().toISOString(),
    });

    this.saveCart();
    this.updateCartCount();
    this.showNotification(`${product.name} added to cart!`);
  }

  updateCartCount() {
    const countElement = document.querySelector(".cart-count");
    if (countElement) {
      countElement.textContent = this.cart.length;
    }
  }

  showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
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
}

let shoppingCart;

document.addEventListener("DOMContentLoaded", () => {
  shoppingCart = new ShoppingCart();
  window.shoppingCart = shoppingCart;
});
