class CartManager {
  constructor() {
    this.cart = this.loadCart();
    this.init();
  }

  init() {
    this.displayCart();
  }

  loadCart() {
    const saved = localStorage.getItem("marasoft_cart");
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem("marasoft_cart", JSON.stringify(this.cart));
  }

  displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartSummary = document.getElementById("cart-summary");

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
      total += price;

      itemsHTML += `
                <div class="cart-item">
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p class="item-price">${item.price}</p>
                    </div>
                    <div class="item-actions">
                        <button class="remove-btn" data-index="${index}">Remove</button>
                    </div>
                </div>
            `;
    });

    cartItems.innerHTML = itemsHTML;

    cartSummary.innerHTML = `
            <div class="summary-card">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal (${this.cart.length} items)</span>
                    <span>₦${total.toLocaleString()}</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>₦${total.toLocaleString()}</span>
                </div>
                <button id="proceed-checkout" class="checkout-btn">Proceed to Checkout</button>
            </div>
        `;

    this.attachEventListeners();
  }

  extractPrice(priceString) {
    return parseInt(priceString.replace(/[^\d]/g, ""));
  }

  removeItem(index) {
    this.cart.splice(index, 1);
    this.saveCart();
    this.displayCart();
  }

  attachEventListeners() {
    // Remove item buttons
    document.querySelectorAll(".remove-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = parseInt(e.target.dataset.index);
        this.removeItem(index);
      });
    });

    // Proceed to checkout button
    const checkoutBtn = document.getElementById("proceed-checkout");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
    }
  }
}

// Initialize cart manager when page loads
document.addEventListener("DOMContentLoaded", () => {
  new CartManager();
});
