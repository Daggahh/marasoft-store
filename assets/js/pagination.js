class ProductManager {
  constructor() {
    this.products = this.getDemoProducts();
    this.currentPage = 1;
    this.itemsPerPage = 12;
    this.currentSort = "popularity";

    this.init();
  }

  getDemoProducts() {
    return [
      {
        id: 1,
        name: "Classic Leather Wallet",
        brand: "Fossil",
        price: 12000,
        oldPrice: 15000,
        discount: 20,
        rating: 4.7,
        reviewsCount: 432,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1752837304115-a20767707bf5?w=400&h=400&fit=crop",
      },
      {
        id: 2,
        name: "Smart Bluetooth Speaker",
        brand: "Sonos",
        price: 85000,
        oldPrice: 95000,
        discount: 11,
        rating: 4.8,
        reviewsCount: 982,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1667543239971-7d8a0393b4ea?w=400&h=400&fit=crop",
      },
      {
        id: 3,
        name: "Men’s Casual Sneakers",
        brand: "Nike",
        price: 30000,
        oldPrice: 36000,
        discount: 17,
        rating: 4.6,
        reviewsCount: 1543,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
      },
      {
        id: 4,
        name: "Minimalist Wristwatch",
        brand: "Daniel Wellington",
        price: 45000,
        oldPrice: null,
        discount: null,
        rating: 4.5,
        reviewsCount: 756,
        stock: true,
        thumbnailUrl:
          "https://plus.unsplash.com/premium_photo-1728582543518-5cc829c512d4?w=400&h=400&fit=crop",
      },
      {
        id: 5,
        name: "Portable Espresso Maker",
        brand: "Wacaco",
        price: 25000,
        oldPrice: 28000,
        discount: 11,
        rating: 4.7,
        reviewsCount: 398,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1637029874508-378226bffac8?w=400&h=400&fit=crop",
      },
      {
        id: 6,
        name: "Luxury Handbag",
        brand: "Michael Kors",
        price: 150000,
        oldPrice: 180000,
        discount: 17,
        rating: 4.8,
        reviewsCount: 1289,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1682364853177-b69f92750a96?w=400&h=400&fit=crop",
      },
      {
        id: 7,
        name: "Scented Soy Candle Set",
        brand: "Yankee Candle",
        price: 18000,
        oldPrice: null,
        discount: null,
        rating: 4.6,
        reviewsCount: 245,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1663747064413-a3438179ec14?w=400&h=400&fit=crop",
      },
      {
        id: 8,
        name: "Wireless Earbuds - Noise Cancelling",
        brand: "Sony",
        price: 95000,
        oldPrice: 110000,
        discount: 14,
        rating: 4.9,
        reviewsCount: 2034,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1598900863662-da1c3e6dd9d9?w=400&h=400&fit=crop",
      },
      {
        id: 9,
        name: "Wooden Coffee Table",
        brand: "IKEA",
        price: 65000,
        oldPrice: 72000,
        discount: 10,
        rating: 4.5,
        reviewsCount: 532,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1551909402-f3411b5c4248?w=400&h=400&fit=crop",
      },
      {
        id: 10,
        name: "Designer Sunglasses",
        brand: "Ray-Ban",
        price: 80000,
        oldPrice: 95000,
        discount: 16,
        rating: 4.7,
        reviewsCount: 1342,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1695057221246-3ab8a2ff5bf2?w=400&h=400&fit=crop",
      },
      {
        id: 11,
        name: "Cotton Bed Sheets - Queen Size",
        brand: "Brooklinen",
        price: 32000,
        oldPrice: 38000,
        discount: 15,
        rating: 4.6,
        reviewsCount: 645,
        stock: true,
        thumbnailUrl:
          "https://plus.unsplash.com/premium_photo-1670869815097-4af200de78f0?w=400&h=400&fit=crop",
      },
      {
        id: 12,
        name: "Smart Fitness Tracker",
        brand: "Fitbit",
        price: 55000,
        oldPrice: 65000,
        discount: 15,
        rating: 4.7,
        reviewsCount: 1743,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1585823339274-26b392cefe45?w=400&h=400&fit=crop",
      },
      {
        id: 13,
        name: "Gourmet Chef Knife",
        brand: "Shun",
        price: 42000,
        oldPrice: 50000,
        discount: 16,
        rating: 4.9,
        reviewsCount: 521,
        stock: true,
        thumbnailUrl:
          "https://plus.unsplash.com/premium_photo-1689247409761-31e49f85b5af?w=400&h=400&fit=crop",
      },
      {
        id: 14,
        name: "Instant Pot Multi-Cooker",
        brand: "Instant Pot",
        price: 75000,
        oldPrice: 85000,
        discount: 12,
        rating: 4.8,
        reviewsCount: 2012,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1588279102558-dabc7b32d9b1?w=400&h=400&fit=crop",
      },
      {
        id: 15,
        name: "Organic Face Serum",
        brand: "The Ordinary",
        price: 15000,
        oldPrice: 18000,
        discount: 17,
        rating: 4.6,
        reviewsCount: 893,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1666025068567-31e8618c0be2?w=400&h=400&fit=crop",
      },
      {
        id: 16,
        name: "Premium Beard Trimmer",
        brand: "Philips",
        price: 38000,
        oldPrice: 42000,
        discount: 10,
        rating: 4.5,
        reviewsCount: 678,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1646376235675-e74224635744?w=400&h=400&fit=crop",
      },
      {
        id: 17,
        name: "Artisan Coffee Beans - 1kg",
        brand: "Blue Bottle",
        price: 22000,
        oldPrice: null,
        discount: null,
        rating: 4.8,
        reviewsCount: 432,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1677443144837-e80ccaa9555f?w=400&h=400&fit=crop",
      },
      {
        id: 18,
        name: "Luxury Perfume - 100ml",
        brand: "Chanel",
        price: 180000,
        oldPrice: 210000,
        discount: 15,
        rating: 4.9,
        reviewsCount: 1423,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1640975972263-1f73398e943b?w=400&h=400&fit=crop",
      },
      {
        id: 19,
        name: "Hardcover Novel - Bestseller",
        brand: "Penguin",
        price: 12000,
        oldPrice: 15000,
        discount: 20,
        rating: 4.7,
        reviewsCount: 321,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1622704036790-6c6dcb26bd10?w=400&h=400&fit=crop",
      },
      {
        id: 20,
        name: "Noise Cancelling Headphones",
        brand: "Bose",
        price: 150000,
        oldPrice: 170000,
        discount: 12,
        rating: 4.9,
        reviewsCount: 2843,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1566286378558-5d52a6710b6e?w=400&h=400&fit=crop",
      },
      {
        id: 21,
        name: "Ceramic Dinnerware Set - 16 Pieces",
        brand: "Corelle",
        price: 60000,
        oldPrice: 72000,
        discount: 17,
        rating: 4.6,
        reviewsCount: 532,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1611757947339-7aadab3fff93?w=400&h=400&fit=crop",
      },
      {
        id: 22,
        name: "Adjustable Office Chair",
        brand: "Herman Miller",
        price: 220000,
        oldPrice: 250000,
        discount: 12,
        rating: 4.8,
        reviewsCount: 874,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?w=400&h=400&fit=crop",
      },
      {
        id: 23,
        name: "Bamboo Cutting Board",
        brand: "Oxo",
        price: 14000,
        oldPrice: 18000,
        discount: 22,
        rating: 4.7,
        reviewsCount: 256,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1660002561318-6ef0a0ae1f04?w=400&h=400&fit=crop",
      },
      {
        id: 24,
        name: "Cotton Hoodie - Unisex",
        brand: "H&M",
        price: 25000,
        oldPrice: 30000,
        discount: 17,
        rating: 4.5,
        reviewsCount: 1423,
        stock: true,
        thumbnailUrl:
          "https://plus.unsplash.com/premium_photo-1673125510222-1a51e3a8ccb0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8aG9vZGllfGVufDB8fDB8fHww",
      },
      {
        id: 25,
        name: "Electric Toothbrush",
        brand: "Oral-B",
        price: 35000,
        oldPrice: 42000,
        discount: 16,
        rating: 4.6,
        reviewsCount: 932,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1738235455537-48e009d369a6?w=400&h=400&fit=crop",
      },
      {
        id: 26,
        name: "Compact DSLR Camera",
        brand: "Canon",
        price: 280000,
        oldPrice: 320000,
        discount: 13,
        rating: 4.8,
        reviewsCount: 1245,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop",
      },
      {
        id: 27,
        name: "Decorative Throw Pillow Set",
        brand: "Urban Outfitters",
        price: 20000,
        oldPrice: 25000,
        discount: 20,
        rating: 4.6,
        reviewsCount: 342,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1738235455537-48e009d369a6?w=400&h=400&fit=crop",
      },
      {
        id: 28,
        name: "Yoga Mat - Non Slip",
        brand: "Lululemon",
        price: 18000,
        oldPrice: 22000,
        discount: 18,
        rating: 4.7,
        reviewsCount: 743,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400&h=400&fit=crop",
      },
      {
        id: 29,
        name: "Silk Pillowcase - Pair",
        brand: "Slip",
        price: 30000,
        oldPrice: 35000,
        discount: 14,
        rating: 4.8,
        reviewsCount: 564,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1645654731316-a350fdcf3bae?w=400&h=400&fit=crop",
      },
      {
        id: 30,
        name: "Travel Backpack - 40L",
        brand: "North Face",
        price: 65000,
        oldPrice: 75000,
        discount: 13,
        rating: 4.7,
        reviewsCount: 943,
        stock: true,
        thumbnailUrl:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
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
