class CartManager {
  constructor() {
    this.waitForDependencies();
  }

  waitForDependencies() {
    if (window.shoppingCart && window.appManager) {
      this.init();
    } else {
      setTimeout(() => this.waitForDependencies(), 50);
    }
  }

  init() {
    this.displayCart();
  }

  get cart() {
    return window.shoppingCart.cart;
  }

  saveCart() {
    window.shoppingCart.saveCart();
  }

  displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartSummary = document.getElementById("cart-summary");

    if (!cartItems || !cartSummary) return;

    if (this.cart.length === 0) {
      cartItems.innerHTML = `
        <div class="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Add some amazing products to your cart!</p>
          <a href="index.html" class="continue-shopping-btn">Continue Shopping</a>
        </div>
      `;
      cartSummary.innerHTML = "";
      return;
    }

    let total = 0;
    let itemsHTML = "";

    this.cart.forEach((item, index) => {
      const price = this.extractPrice(item.price);
      const itemTotal = price * (item.quantity || 1);
      total += itemTotal;

      itemsHTML += this.createCartItemHTML(item, index);
    });

    cartItems.innerHTML = itemsHTML;
    cartSummary.innerHTML = this.createCartSummaryHTML(total);
    this.attachEventListeners();
  }

  createCartItemHTML(item, index) {
    return `
      <div class="cart-item">
        <div class="item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="item-details">
          <div class="item-brand">${item.brand || 'Brand'}</div>
          <h4 class="item-name">${item.name}</h4>
          <p class="item-price">${item.price}</p>
        </div>
        <div class="item-actions">
          <div class="quantity-controls">
            <button class="quantity-btn" data-index="${index}" data-action="decrease">-</button>
            <span class="quantity-display">${item.quantity || 1}</span>
            <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>
          </div>
          <button class="remove-btn" data-index="${index}">Remove</button>
        </div>
      </div>
    `;
  }

  createCartSummaryHTML(total) {
    const totalItems = this.cart.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    );

    return `
      <div class="summary-card">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${totalItems} items)</span>
          <span>₦${total.toLocaleString()}</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>₦${total.toLocaleString()}</span>
        </div>
        <button id="proceed-checkout" class="checkout-btn">Proceed to Checkout</button>
        <a href="index.html" class="continue-shopping-btn">Continue Shopping</a>
      </div>
    `;
  }

  extractPrice(priceString) {
    return parseInt(priceString.replace(/[^\d]/g, ""));
  }

  updateQuantity(index, change) {
    const item = this.cart[index];
    if (item) {
      const newQuantity = (item.quantity || 1) + change;
      if (newQuantity > 0) {
        item.quantity = newQuantity;
        window.shoppingCart.showTopNotification(
          "✅ Item quantity has been updated",
          "success"
        );
      } else {
        this.cart.splice(index, 1);
        window.shoppingCart.showTopNotification(
          "✅ Product was removed from cart successfully",
          "success"
        );
      }
      this.saveCart();
      this.displayCart();
      window.shoppingCart.updateCartCount();
    }
  }

  removeItem(index) {
    this.cart.splice(index, 1);
    this.saveCart();
    this.displayCart();
    window.shoppingCart.updateCartCount();
    window.shoppingCart.showTopNotification(
      "✅ Product was removed from cart successfully",
      "success"
    );
  }

  attachEventListeners() {
    document.querySelectorAll(".quantity-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = parseInt(e.target.dataset.index);
        const action = e.target.dataset.action;
        const change = action === "increase" ? 1 : -1;
        this.updateQuantity(index, change);
      });
    });

    document.querySelectorAll(".remove-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = parseInt(e.target.dataset.index);
        this.removeItem(index);
      });
    });

    const checkoutBtn = document.getElementById("proceed-checkout");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-items")) {
    new CartManager();
  }
});
