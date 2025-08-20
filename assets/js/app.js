class AppManager {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    this.initializeUser();
    this.setupGlobalEventListeners();
    this.setupScrollToTop();
    this.setupUserDropdown();
    this.handleLoginRedirect();
  }

  initializeUser() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlUser = urlParams.get("username");
    const storedUser = localStorage.getItem("current_user");

    if (urlUser) {
      this.currentUser = decodeURIComponent(urlUser);
      localStorage.setItem("current_user", this.currentUser);
    } else {
      this.currentUser = storedUser || "User";
    }

    this.updateUserDisplay();
  }

  updateUserDisplay() {
    const userDisplayElements = document.querySelectorAll("#username-display");
    userDisplayElements.forEach((element) => {
      element.textContent = this.currentUser;
    });
  }

  getCurrentUser() {
    return this.currentUser;
  }

  setupUserDropdown() {
    const userDropdown = document.querySelector(".user-dropdown");
    const dropdownBtn = document.querySelector(".user-dropdown-btn");
    const dropdownMenu = document.querySelector(".dropdown-menu");

    if (!userDropdown || !dropdownBtn || !dropdownMenu) return;

    this.updateUserDropdownContent();

    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("show");
      userDropdown.classList.toggle("open");
    });

    document.addEventListener("click", () => {
      dropdownMenu.classList.remove("show");
      userDropdown.classList.remove("open");
    });
  }

  updateUserDropdownContent() {
    const dropdownMenu = document.querySelector(".dropdown-menu");
    if (!dropdownMenu) return;

    if (this.isUserAuthenticated()) {
      dropdownMenu.innerHTML = `
        <a href="orders.html" class="dropdown-item orders-link">Orders</a>
        <div class="dropdown-divider"></div>
        <a href="php/logout.php" class="dropdown-item logout-link">Logout</a>
      `;
    } else {
      dropdownMenu.innerHTML = `
        <a href="login.html" class="dropdown-item login-link">Login</a>
        <div class="dropdown-divider"></div>
        <a href="register.html" class="dropdown-item register-link">Register</a>
      `;
    }
  }

  isUserAuthenticated() {
    return (
      this.currentUser &&
      this.currentUser !== "User" &&
      this.currentUser !== "guest"
    );
  }

  setupScrollToTop() {
    const scrollToTopBtn = document.getElementById("scroll-to-top");
    if (!scrollToTopBtn) return;

    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add("show");
      } else {
        scrollToTopBtn.classList.remove("show");
      }
    });

    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  handleLoginRedirect() {
    const urlParams = new URLSearchParams(window.location.search);
    const loginSuccess = urlParams.get("login");
    const username = urlParams.get("username");

    if (loginSuccess === "success" && username) {
      this.processSuccessfulLogin(username);
    }
  }

  processSuccessfulLogin(username) {
    const decodedUsername = decodeURIComponent(username);
    const storedNewUser = localStorage.getItem("just_registered_username");

    this.waitForShoppingCart(() => {
      if (
        storedNewUser &&
        storedNewUser.toLowerCase() === decodedUsername.toLowerCase()
      ) {
        window.shoppingCart.showSignupNotification(decodedUsername);
        localStorage.removeItem("just_registered_username");
      } else {
        window.shoppingCart.showLoginNotification(decodedUsername);
      }
    });

    this.cleanupURL();
  }

  waitForShoppingCart(callback) {
    if (window.shoppingCart) {
      callback();
    } else {
      setTimeout(() => this.waitForShoppingCart(callback), 50);
    }
  }

  cleanupURL() {
    const basePath = window.location.pathname.replace(/index\.html$/, "");
    window.history.replaceState({}, document.title, basePath);
  }

  setupGlobalEventListeners() {
    document.addEventListener("cartUpdated", () => {
      this.syncCartAcrossPages();
    });

    document.addEventListener("userChanged", () => {
      this.updateUserDisplay();
    });
  }

  syncCartAcrossPages() {
    if (window.shoppingCart) {
      window.shoppingCart.updateCartCount();
    }
  }

  extractPrice(priceString) {
    return parseInt(priceString.replace(/[^\d]/g, ""));
  }

  generateReference() {
    return "MSP_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
  }

  getCurrentUserOrders() {
    const allOrders = JSON.parse(localStorage.getItem("user_orders") || "{}");
    return allOrders[this.currentUser] || [];
  }

  saveUserOrder(order) {
    const allOrders = JSON.parse(localStorage.getItem("user_orders") || "{}");
    if (!allOrders[this.currentUser]) {
      allOrders[this.currentUser] = [];
    }
    allOrders[this.currentUser].push(order);
    localStorage.setItem("user_orders", JSON.stringify(allOrders));
  }

  getBaseUrl() {
    const { origin, pathname } = window.location;
    const parts = pathname.split("/");
    if (parts.length > 2) {
      parts.pop();
      return origin + parts.join("/") + "/";
    }
    return origin + "/";
  }
}

let appManager;

document.addEventListener("DOMContentLoaded", () => {
  appManager = new AppManager();
  window.appManager = appManager;
});
