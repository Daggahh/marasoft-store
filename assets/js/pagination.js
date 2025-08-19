class ProductManager {
  constructor() {
    this.products = this.getGamingProducts();
    this.currentPage = 1;
    this.itemsPerPage = 12;
    this.currentSort = "popularity";

    this.init();
  }

  getGamingProducts() {
    return [
      {
        id: 1,
        name: "HyperStrike Pro Mechanical Gaming Keyboard - RGB",
        brand: "HyperX",
        price: 45000,
        oldPrice: 52000,
        discount: 13,
        rating: 4.8,
        reviewsCount: 1247,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1541140532154-b262d2c0d2e3?w=400&h=400&fit=crop",
      },
      {
        id: 2,
        name: "Viper Elite Gaming Mouse - 25K DPI",
        brand: "Razer",
        price: 18500,
        oldPrice: null,
        discount: null,
        rating: 4.6,
        reviewsCount: 892,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
      },
      {
        id: 3,
        name: "Stealth Pro Gaming Headset - 7.1 Surround",
        brand: "SteelSeries",
        price: 35999,
        oldPrice: 42000,
        discount: 14,
        rating: 4.7,
        reviewsCount: 1563,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      },
      {
        id: 4,
        name: 'UltraWide Gaming Monitor - 34" 144Hz',
        brand: "LG",
        price: 84000,
        oldPrice: 95000,
        discount: 12,
        rating: 4.9,
        reviewsCount: 2341,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=400&fit=crop",
      },
      {
        id: 5,
        name: "Pro Gaming Chair - Ergonomic Design",
        brand: "SecretLab",
        price: 140000,
        oldPrice: 165000,
        discount: 15,
        rating: 4.8,
        reviewsCount: 1876,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      },
      {
        id: 6,
        name: "Elite Gaming Mousepad - Extended",
        brand: "Corsair",
        price: 14000,
        oldPrice: null,
        discount: null,
        rating: 4.5,
        reviewsCount: 567,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=400&fit=crop",
      },
      {
        id: 7,
        name: "ThunderBolt Gaming Controller - Wireless",
        brand: "Xbox",
        price: 25000,
        oldPrice: 30000,
        discount: 17,
        rating: 4.7,
        reviewsCount: 2341,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
      },
      {
        id: 8,
        name: "Nitro Gaming Laptop - RTX 4060",
        brand: "Acer",
        price: 450000,
        oldPrice: 520000,
        discount: 13,
        rating: 4.8,
        reviewsCount: 892,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
      },
      {
        id: 9,
        name: "Stream Deck - 15 LCD Keys",
        brand: "Elgato",
        price: 75000,
        oldPrice: 85000,
        discount: 12,
        rating: 4.6,
        reviewsCount: 445,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
      },
      {
        id: 10,
        name: "Gaming Microphone - USB Condenser",
        brand: "Blue",
        price: 32000,
        oldPrice: null,
        discount: null,
        rating: 4.5,
        reviewsCount: 678,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
      },
      {
        id: 11,
        name: "Pro Gaming Desk - Carbon Fiber",
        brand: "Arozzi",
        price: 95000,
        oldPrice: 110000,
        discount: 14,
        rating: 4.7,
        reviewsCount: 1234,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop",
      },
      {
        id: 12,
        name: "Gaming Router - WiFi 6E",
        brand: "ASUS",
        price: 68000,
        oldPrice: 75000,
        discount: 9,
        rating: 4.6,
        reviewsCount: 789,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&h=400&fit=crop",
      },
      {
        id: 13,
        name: "Elite Gaming Speakers - 2.1 System",
        brand: "Logitech",
        price: 42000,
        oldPrice: 48000,
        discount: 13,
        rating: 4.5,
        reviewsCount: 567,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop",
      },
      {
        id: 14,
        name: "Pro Gaming Webcam - 4K Resolution",
        brand: "Logitech",
        price: 55000,
        oldPrice: 65000,
        discount: 15,
        rating: 4.7,
        reviewsCount: 892,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
      },
      {
        id: 15,
        name: "Gaming SSD - 2TB NVMe",
        brand: "Samsung",
        price: 38000,
        oldPrice: null,
        discount: null,
        rating: 4.9,
        reviewsCount: 1567,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1597872200969-2b65dbbbd2b6?w=400&h=400&fit=crop",
      },
      {
        id: 16,
        name: "Elite Gaming RAM - 32GB DDR5",
        brand: "G.Skill",
        price: 45000,
        oldPrice: 52000,
        discount: 13,
        rating: 4.8,
        reviewsCount: 1234,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=400&fit=crop",
      },
      {
        id: 17,
        name: "Pro Gaming CPU Cooler - Liquid",
        brand: "NZXT",
        price: 28000,
        oldPrice: 32000,
        discount: 13,
        rating: 4.6,
        reviewsCount: 678,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      },
      {
        id: 18,
        name: "Gaming Power Supply - 850W Gold",
        brand: "EVGA",
        price: 35000,
        oldPrice: 40000,
        discount: 13,
        rating: 4.7,
        reviewsCount: 789,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=400&h=400&fit=crop",
      },
      {
        id: 19,
        name: "Elite Gaming Case - Full Tower",
        brand: "Phanteks",
        price: 65000,
        oldPrice: 75000,
        discount: 13,
        rating: 4.8,
        reviewsCount: 567,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop",
      },
      {
        id: 20,
        name: "Pro Gaming GPU - RTX 4070",
        brand: "NVIDIA",
        price: 280000,
        oldPrice: 320000,
        discount: 13,
        rating: 4.9,
        reviewsCount: 2341,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593640408182-31c70c8268f7?w=400&h=400&fit=crop",
      },
      {
        id: 21,
        name: "Gaming Motherboard - Z790 Chipset",
        brand: "MSI",
        price: 85000,
        oldPrice: 95000,
        discount: 11,
        rating: 4.7,
        reviewsCount: 892,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      },
      {
        id: 22,
        name: "Elite Gaming UPS - 1500VA",
        brand: "APC",
        price: 95000,
        oldPrice: 110000,
        discount: 14,
        rating: 4.6,
        reviewsCount: 445,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=400&h=400&fit=crop",
      },
      {
        id: 23,
        name: "Pro Gaming Surge Protector - 8 Outlets",
        brand: "Belkin",
        price: 18000,
        oldPrice: null,
        discount: null,
        rating: 4.5,
        reviewsCount: 678,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop",
      },
      {
        id: 24,
        name: "Gaming Cable Management Kit",
        brand: "CableMod",
        price: 12000,
        oldPrice: 15000,
        discount: 20,
        rating: 4.4,
        reviewsCount: 234,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593640408182-31c70c8268f7?w=400&h=400&fit=crop",
      },
      {
        id: 25,
        name: "Elite Gaming LED Strip - RGB",
        brand: "Philips Hue",
        price: 25000,
        oldPrice: 30000,
        discount: 17,
        rating: 4.6,
        reviewsCount: 567,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      },
      {
        id: 26,
        name: "Pro Gaming Fan - 120mm RGB",
        brand: "Noctua",
        price: 8500,
        oldPrice: null,
        discount: null,
        rating: 4.8,
        reviewsCount: 789,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=400&h=400&fit=crop",
      },
      {
        id: 27,
        name: "Gaming Thermal Paste - High Performance",
        brand: "Arctic",
        price: 3500,
        oldPrice: 4500,
        discount: 22,
        rating: 4.7,
        reviewsCount: 1234,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=400&fit=crop",
      },
      {
        id: 28,
        name: "Elite Gaming Tool Kit - Complete Set",
        brand: "iFixit",
        price: 18000,
        oldPrice: 22000,
        discount: 18,
        rating: 4.8,
        reviewsCount: 456,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1593640408182-31c70c8268f7?w=400&h=400&fit=crop",
      },
      {
        id: 29,
        name: "Pro Gaming Anti-Static Mat",
        brand: "Rosewill",
        price: 8000,
        oldPrice: null,
        discount: null,
        rating: 4.5,
        reviewsCount: 234,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      },
      {
        id: 30,
        name: "Gaming Desk Organizer - Multi-Compartment",
        brand: "VIVO",
        price: 15000,
        oldPrice: 18000,
        discount: 17,
        rating: 4.6,
        reviewsCount: 345,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=400&h=400&fit=crop",
      },
    ];
  }

  init() {
    this.setupEventListeners();
    this.renderProducts();
    this.renderPagination();
    this.updateProductsCount();
  }

  setupEventListeners() {
    const sortDropdown = document.querySelector(".sort-dropdown");
    const sortDropdownBtn = document.getElementById("sort-dropdown-btn");
    const sortDropdownMenu = document.querySelector(".sort-dropdown-menu");
    const sortItems = document.querySelectorAll(
      ".sort-dropdown-menu .dropdown-item"
    );

    if (sortDropdown && sortDropdownBtn && sortDropdownMenu) {
      sortDropdownBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sortDropdownMenu.classList.toggle("show");
        sortDropdown.classList.toggle("open");
      });

      sortItems.forEach((item) => {
        item.addEventListener("click", (e) => {
          const value = e.target.dataset.value;
          const displayText = e.target.textContent;

          this.currentSort = value;
          this.currentPage = 1;

          document.getElementById("sort-display").textContent = displayText;

          sortDropdownMenu.classList.remove("show");
          sortDropdown.classList.remove("open");

          this.renderProducts();
          this.renderPagination();
        });
      });

      document.addEventListener("click", () => {
        sortDropdownMenu.classList.remove("show");
        sortDropdown.classList.remove("open");
      });
    }
  }

  getSortedProducts() {
    const sorted = [...this.products];

    switch (this.currentSort) {
      case "popularity":
        return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
      case "newest":
        return sorted.sort((a, b) => b.id - a.id);
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      default:
        return sorted;
    }
  }

  getCurrentPageProducts() {
    const sorted = this.getSortedProducts();
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return sorted.slice(startIndex, endIndex);
  }

  renderProducts() {
    const productsGrid = document.getElementById("products-grid");
    const currentProducts = this.getCurrentPageProducts();

    productsGrid.innerHTML = currentProducts
      .map((product) => this.createProductCard(product))
      .join("");

    this.attachAddToCartListeners();
    this.updateProductsCount();

    if (window.shoppingCart) {
      window.shoppingCart.updateProductButtons();
    }
  }

  createProductCard(product) {
    const oldPrice = product.oldPrice
      ? `<span class="old-price">₦${product.oldPrice.toLocaleString()}</span>`
      : "";
    const stars =
      "★".repeat(Math.floor(product.rating)) +
      "☆".repeat(5 - Math.floor(product.rating));

    return `
      <article class="product-card" data-product-id="${
        product.id
      }" role="article" aria-label="${product.name}">
        <div class="product-image">
          <img src="${product.thumbnailUrl}" alt="${
      product.name
    } image" loading="lazy" width="300" height="300" />
        </div>
        <div class="product-info">
          <div class="product-store">${product.brand}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="price-row">
            <span class="price">₦${product.price.toLocaleString()}</span>
            ${oldPrice}
            ${
              product.discount
                ? `<span class="discount-badge">-${product.discount}%</span>`
                : ""
            }
          </div>
          <div class="rating-row">
            <div class="rating" aria-hidden="true">${stars}</div>
            <span class="reviews">(${product.reviewsCount})</span>
          </div>
          <button class="add-to-cart-btn" data-product-id="${
            product.id
          }">Add to Cart</button>
        </div>
      </article>
    `;
  }

  attachAddToCartListeners() {
    document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const product = this.products.find((p) => p.id === productId);

        if (product && window.shoppingCart) {
          const cartItem = {
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: `₦${product.price.toLocaleString()}`,
            image: product.thumbnailUrl,
          };

          window.shoppingCart.addToCart(cartItem);
        }
      });
    });
  }

  renderPagination() {
    const paginationContainer = document.getElementById("pagination-container");
    const totalPages = Math.ceil(this.products.length / this.itemsPerPage);

    if (totalPages <= 1) {
      paginationContainer.innerHTML = "";
      return;
    }

    let paginationHTML = '<div class="pagination-wrapper">';

    if (this.currentPage > 1) {
      paginationHTML += `<button class="pagination-btn prev" onclick="productManager.goToPage(${
        this.currentPage - 1
      })">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m15 18-6-6 6-6"/>
        </svg>
        Previous
      </button>`;
    }

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= this.currentPage - 2 && i <= this.currentPage + 2)
      ) {
        const isActive = i === this.currentPage ? "active" : "";
        paginationHTML += `<button class="pagination-btn ${isActive}" onclick="productManager.goToPage(${i})">${i}</button>`;
      } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
        paginationHTML += `<span class="pagination-ellipsis">...</span>`;
      }
    }

    if (this.currentPage < totalPages) {
      paginationHTML += `<button class="pagination-btn next" onclick="productManager.goToPage(${
        this.currentPage + 1
      })">
        Next
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </button>`;
    }

    paginationHTML += "</div>";
    paginationContainer.innerHTML = paginationHTML;
  }

  goToPage(page) {
    this.currentPage = page;
    this.renderProducts();
    this.renderPagination();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  updateProductsCount() {
    const countEl = document.getElementById("products-count");
    if (countEl) {
      countEl.textContent = `(${this.products.length})`;
    }
  }
}

let productManager;

document.addEventListener("DOMContentLoaded", () => {
  productManager = new ProductManager();
  window.productManager = productManager;
});
