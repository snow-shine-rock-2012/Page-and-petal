
"use strict";

// PAGE & PETAL — STORE CONFIGURATION

const products = [
  {
    id: 1,
    name: "Blossom Garden Bookmark",
    category: "bookmarks",
    categoryName: "Bookmarks",
    price: 99,
    label: "BESTSELLER",
    description: "A floral-inspired bookmark for book lovers.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 2,
    name: "Pastel Dreams Bookmark",
    category: "bookmarks",
    categoryName: "Bookmarks",
    price: 89,
    label: "NEW",
    description: "A soft pastel design for your favourite reads.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 3,
    name: "Personalised Name Bookmark",
    category: "custom",
    categoryName: "Custom bookmarks",
    price: 149,
    label: "PERSONALISED",
    description: "A bookmark featuring your chosen name.",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 4,
    name: "Custom Floral Bookmark",
    category: "custom",
    categoryName: "Custom bookmarks",
    price: 169,
    label: "CUSTOM",
    description: "A floral-inspired design made to your preference.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 5,
    name: "Little Flower Sticker Set",
    category: "stickers",
    categoryName: "Stickers",
    price: 79,
    label: "CUTE PICK",
    description: "A cheerful set for notebooks and journals.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&auto=format&fit=crop&q=85"
  },
  {
    id: 6,
    name: "Study Mood Stickers",
    category: "stickers",
    categoryName: "Stickers",
    price: 69,
    label: "FAVOURITE",
    description: "Little decorative details for your study desk.",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=700&auto=format&fit=crop&q=85"
  }
];

// These are demonstration prices, not confirmed selling prices.
const CURRENCY = "INR";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 0
  }).format(amount);

// ELEMENTS

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-button");

const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");

const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const continueShoppingButton = document.getElementById("continueShopping");

const checkoutButton = document.getElementById("checkoutButton");
const orderModal = document.getElementById("orderModal");
const closeModalButton = document.getElementById("closeModal");
const orderSummary = document.getElementById("orderSummary");
const modalSubtotal = document.getElementById("modalSubtotal");
const copyOrderButton = document.getElementById("copyOrder");
const copyFeedback = document.getElementById("copyFeedback");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// CART STORAGE

let cart = [];

try {
  const savedCart = localStorage.getItem("pageAndPetalCart");
  const parsedCart = savedCart ? JSON.parse(savedCart) : [];

  if (Array.isArray(parsedCart)) {
    cart = parsedCart.filter(item =>
      Number.isInteger(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      products.some(product => product.id === item.id)
    );
  }
} catch (error) {
  console.warn("Saved cart could not be loaded.", error);
}

function saveCart() {
  try {
    localStorage.setItem("pageAndPetalCart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Cart could not be saved in this browser.", error);
  }
}

// PRODUCT DISPLAY

function renderProducts(category = "all") {
  const visibleProducts = products.filter(product =>
    category === "all" || product.category === category
  );

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x675/f5e3e2/76575a?text=Page+%26+Petal';"
        >
        <span class="product-label">${product.label}</span>
      </div>

      <div class="product-details">
        <span class="product-category">${product.categoryName}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}">
            Add to bag +
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// CATEGORY FILTERS

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    renderProducts(button.dataset.category);
  });
});

// ADD TO CART

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const productId = Number(button.dataset.add);

  if (!Number.isInteger(productId)) return;

  addToCart(productId);

  button.textContent = "Added ✓";

  setTimeout(() => {
    button.textContent = "Add to bag +";
  }, 900);
});

// CART QUANTITIES

function changeQuantity(productId, change) {
  const item = cart.find(entry => entry.id === productId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
}

// CART TOTALS

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// RENDER CART

function renderCart() {
  cartCount.textContent = getCartCount();

  const total = getCartTotal();

  cartSubtotal.textContent = formatPrice(total);
  checkoutButton.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">
        Your bag is waiting for something lovely. ♡
      </p>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}"
          onerror="this.onerror=null;this.src='https://placehold.co/200x220/f5e3e2/76575a?text=Product';">

        <div>
          <h3>${product.name}</h3>
          <p class="cart-item-price">
            ${formatPrice(product.price)} each
          </p>

          <div class="quantity-controls">
            <button data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-increase="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <button class="remove-item" data-remove="${product.id}">
          Remove
        </button>
      </div>
    `;
  }).join("");
}

// CART BUTTON ACTIONS

cartItems.addEventListener("click", event => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) {
    changeQuantity(Number(increase.dataset.increase), 1);
  }

  if (decrease) {
    changeQuantity(Number(decrease.dataset.decrease), -1);
  }

  if (remove) {
    removeFromCart(Number(remove.dataset.remove));
  }
});

// OPEN AND CLOSE CART

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("visible");
  document.body.classList.add("cart-open");

  cartDrawer.setAttribute("aria-hidden", "false");
  closeCartButton.focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("visible");
  document.body.classList.remove("cart-open");

  cartDrawer.setAttribute("aria-hidden", "true");
  openCartButton.focus();
}

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
continueShoppingButton.addEventListener("click", closeCart);

// ORDER REVIEW

function createOrderText() {
  const lines = [
    "PAGE & PETAL — ORDER SUMMARY",
    "--------------------------------"
  ];

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (product) {
      lines.push(
        `${product.name} x ${item.quantity} = ${formatPrice(product.price * item.quantity)}`
      );
    }
  });

  lines.push("--------------------------------");
  lines.push(`Subtotal: ${formatPrice(getCartTotal())}`);
  lines.push("");
  lines.push("Delivery charges, if applicable, are extra.");
  lines.push("This is a demo order summary, not a confirmed purchase.");

  return lines.join("\n");
}

function showOrderModal() {
  if (cart.length === 0) return;

  orderSummary.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    return `
      <div class="order-line">
        <span>${product.name} × ${item.quantity}</span>
        <strong>${formatPrice(product.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");

  modalSubtotal.textContent = formatPrice(getCartTotal());

  copyFeedback.textContent = "";

  orderModal.classList.add("visible");
  orderModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  closeModalButton.focus();
}

function closeOrderModal() {
  orderModal.classList.remove("visible");
  orderModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  checkoutButton.focus();
}

checkoutButton.addEventListener("click", showOrderModal);
closeModalButton.addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", event => {
  if (event.target === orderModal) {
    closeOrderModal();
  }
});

// COPY ORDER SUMMARY

copyOrderButton.addEventListener("click", async () => {
  const text = createOrderText();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();

      const copied = document.execCommand("copy");
      textArea.remove();

      if (!copied) throw new Error("Copy unavailable");
    }

    copyFeedback.textContent = "Order summary copied successfully! ♡";
  } catch (error) {
    copyFeedback.textContent =
      "Copy was unavailable. Please select and copy the order details manually.";
  }
});

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

// KEYBOARD ESCAPE SUPPORT

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (orderModal.classList.contains("visible")) {
      closeOrderModal();
    } else if (cartDrawer.classList.contains("open")) {
      closeCart();
    }

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIALISE STORE

renderProducts();
renderCart();

console.log("Page & Petal store is ready! ♡");
