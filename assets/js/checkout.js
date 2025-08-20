class CheckoutManager {
  constructor() {
    this.waitForDependencies();
  }

  waitForDependencies() {
    if (window.shoppingCart && window.appManager) {
      this.cart = window.shoppingCart.cart;
      this.init();
    } else {
      setTimeout(() => this.waitForDependencies(), 50);
    }
  }

  init() {
    if (this.cart.length === 0) {
      window.location.href = "cart.html";
      return;
    }

    this.displayOrderSummary();
    this.attachEventListeners();
  }

  displayOrderSummary() {
    const orderItems = document.getElementById("order-items");
    const orderTotal = document.getElementById("order-total");

    if (!orderItems || !orderTotal) return;

    let total = 0;
    let itemsHTML = "";

    this.cart.forEach((item) => {
      const price = this.extractPrice(item.price);
      const itemTotal = price * (item.quantity || 1);
      total += itemTotal;

      itemsHTML += this.createOrderItemHTML(item);
    });

    orderItems.innerHTML = itemsHTML;

    const totalItems = this.cart.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    );
    orderTotal.innerHTML = `
      <div class="total-row">
        <span>Total (${totalItems} items)</span>
        <span class="total-amount">₦${total.toLocaleString()}</span>
      </div>
    `;

    this.totalAmount = total;
  }

  createOrderItemHTML(item) {
    return `
      <div class="order-item">
        <span class="item-name">${item.name}</span>
        <span class="item-quantity">Qty: ${item.quantity || 1}</span>
        <span class="item-price">${item.price}</span>
      </div>
    `;
  }

  extractPrice(priceString) {
    return parseInt(priceString.replace(/[^\d]/g, ""));
  }

  attachEventListeners() {
    const payBtn = document.getElementById("pay-now-btn");
    if (payBtn) {
      payBtn.addEventListener("click", () => this.processPayment());
    }
  }

  validateForm() {
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!fullname || fullname.length < 2) {
      this.showError("Please enter a valid full name");
      return false;
    }

    if (!this.validateEmail(email)) {
      this.showError("Please enter a valid email address");
      return false;
    }

    if (!phone || phone.length < 10) {
      this.showError("Please enter a valid phone number");
      return false;
    }

    return { fullname, email, phone };
  }

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  async processPayment() {
    const customerData = this.validateForm();
    if (!customerData) return;

    const payBtn = document.getElementById("pay-now-btn");
    payBtn.disabled = true;
    payBtn.textContent = "Processing...";

    try {
      const reference = window.appManager.generateReference();

      const paymentData = {
        merchant_tx_ref: reference,
        redirect_url: window.location.origin + "/checkout-success.php",
        name: customerData.fullname,
        email_address: customerData.email,
        phone_number: customerData.phone,
        amount: (this.totalAmount * 100).toString(),
        currency: "NGN",
        description: `Payment for ${this.cart.reduce(
          (sum, item) => sum + (item.quantity || 1),
          0
        )} items from Marasoft Store`,
      };

      const response = await fetch("php/initiate_payment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      });

      const result = await response.json();

      if (result.status === true && result.data.checkout_url) {
        this.saveCompletedOrder(customerData, reference);
        window.location.href = result.data.checkout_url;
      } else {
        throw new Error(result.message || "Payment initialization failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      this.showError("Payment initialization failed. Please try again.");
      payBtn.disabled = false;
      payBtn.textContent = "Complete Payment";
    }
  }

  saveCompletedOrder(customerData, reference) {
    const order = {
      id: reference,
      date: new Date().toISOString(),
      status: "pending",
      customer: customerData,
      items: [...this.cart],
      total: `₦${this.totalAmount.toLocaleString()}`,
    };

    window.appManager.saveUserOrder(order);
    
    this.saveOrderToDatabase(customerData, reference);
  }

  async saveOrderToDatabase(customerData, reference) {
    try {
      const orderData = {
        reference: reference,
        customer_name: customerData.fullname,
        customer_email: customerData.email,
        customer_phone: customerData.phone,
        items: JSON.stringify(this.cart),
        total_amount: `₦${this.totalAmount.toLocaleString()}`,
        user_id: window.appManager.getCurrentUser() || 'guest'
      };

      const response = await fetch('php/save_order.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();
      if (!result.status) {
        console.error('Failed to save order to database:', result.message);
      }
    } catch (error) {
      console.error('Error saving order to database:', error);
    }
  }

  showError(message) {
    let errorEl = document.querySelector(".error-message");
    if (!errorEl) {
      errorEl = document.createElement("div");
      errorEl.className = "error-message";
      const checkoutForm = document.querySelector(".checkout-form");
      if (checkoutForm) {
        checkoutForm.prepend(errorEl);
      }
    }

    errorEl.textContent = message;
    errorEl.style.display = "block";

    setTimeout(() => {
      errorEl.style.display = "none";
    }, 5000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("order-items")) {
    new CheckoutManager();
  }
});
