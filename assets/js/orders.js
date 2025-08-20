class OrdersManager {
  constructor() {
    this.init();
  }

  init() {
    this.waitForAppManager(() => {
      this.loadOrders();
    });
  }

  waitForAppManager(callback) {
    if (window.appManager) {
      callback();
    } else {
      setTimeout(() => this.waitForAppManager(callback), 50);
    }
  }

  loadOrders() {
    const currentUser = window.appManager.getCurrentUser();
    const orders = this.getUserOrders(currentUser);
    const ordersContent = document.getElementById("orders-content");

    if (!ordersContent) return;

    if (orders.length === 0) {
      ordersContent.innerHTML = `
        <div class="empty-orders">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <h3>No orders yet</h3>
          <p>Your order history will appear here once you make your first purchase.</p>
          <a href="index.html" class="continue-shopping-btn">Start Shopping</a>
        </div>
      `;
    } else {
      ordersContent.innerHTML = orders
        .map((order) => this.createOrderCard(order))
        .join("");
    }
  }

  createOrderCard(order) {
    const statusClass =
      order.status === "processing"
        ? "success"
        : order.status === "cancelled"
        ? "cancelled"
        : order.status === "failed"
        ? "error"
        : "pending";

    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-info">
            <h4>Order #${order.id}</h4>
            <span class="order-date">${new Date(
              order.date
            ).toLocaleDateString()}</span>
          </div>
          <span class="order-status ${statusClass}">${order.status}</span>
        </div>
        <div class="order-items">
          ${order.items.map((item) => this.createOrderItem(item)).join("")}
        </div>
        <div class="order-total">
          <strong>Total: ${order.total}</strong>
        </div>
      </div>
    `;
  }

  createOrderItem(item) {
    return `
      <div class="order-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="item-details">
          <h5>${item.name}</h5>
          <span class="item-quantity">Qty: ${item.quantity}</span>
        </div>
        <span class="item-price">${item.price}</span>
      </div>
    `;
  }

  getUserOrders(username) {
    const allOrders = JSON.parse(localStorage.getItem("user_orders") || "{}");
    return allOrders[username] || [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("orders-content")) {
    window.ordersManager = new OrdersManager();
  }
});
