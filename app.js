// ========================================
// RMY HAUSA FASHION
// Traditional Clothing Online Store
// ========================================


// ========================================
// STORE SETTINGS
// ========================================

// Replace this with Rabiu's WhatsApp number.
// Use country code 234 and remove the first zero.
// Example format: 234XXXXXXXXXX

const WHATSAPP_NUMBER = "234704 037 8599";


// ========================================
// DEFAULT PRODUCTS
// ========================================

const defaultProducts = [
  {
    id: 1,
    name: "Classic Babbar Riga",
    category: "Babbar Riga",
    price: 35000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Babbar+Riga",
    description: "Elegant traditional wear for special occasions."
  },
  {
    id: 2,
    name: "Royal Hausa Kaftan",
    category: "Kaftan",
    price: 28000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Hausa+Kaftan",
    description: "A modern kaftan with a traditional touch."
  },
  {
    id: 3,
    name: "Premium Shadda",
    category: "Shadda",
    price: 55000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Premium+Shadda",
    description: "Premium traditional fabric for elegant outfits."
  },
  {
    id: 4,
    name: "Traditional Hausa Hula",
    category: "Hula",
    price: 12000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Hausa+Hula",
    description: "A stylish finishing touch for your traditional look."
  },
  {
    id: 5,
    name: "Classic Men's Kaftan",
    category: "Kaftan",
    price: 25000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Mens+Kaftan",
    description: "Comfortable traditional clothing for everyday style."
  },
  {
    id: 6,
    name: "Luxury Babbar Riga",
    category: "Babbar Riga",
    price: 45000,
    image: "https://placehold.co/600x750/211d17/d5b36a?text=Luxury+Riga",
    description: "A refined outfit for celebrations and occasions."
  }
];


// ========================================
// LOAD PRODUCTS
// ========================================

function loadProducts() {
  try {
    const saved = localStorage.getItem("rmyProducts");

    if (saved !== null) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Could not load products:", error);
  }

  return defaultProducts;
}

let products = loadProducts();


// ========================================
// LOAD CART
// ========================================

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("rmyCart") || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      item &&
      Number.isFinite(Number(item.id)) &&
      Number.isInteger(Number(item.quantity)) &&
      item.quantity > 0
    );
  } catch (error) {
    return [];
  }
}

let cart = loadCart();


// ========================================
// SAVE DATA
// ========================================

function saveProducts() {
  localStorage.setItem(
    "rmyProducts",
    JSON.stringify(products)
  );
}

function saveCart() {
  localStorage.setItem(
    "rmyCart",
    JSON.stringify(cart)
  );
}


// ========================================
// FORMAT NAIRA
// ========================================

function formatMoney(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}


// ========================================
// PRODUCT DISPLAY
// ========================================

const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");

let activeCategory = "All";

function displayProducts() {
  const searchText = document
    .getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  emptyMessage.style.display =
    filteredProducts.length === 0 ? "block" : "none";

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = function () {
      this.src =
        "https://placehold.co/600x750/211d17/d5b36a?text=RMY+FASHION";
    };

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description || "";

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = formatMoney(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.textContent = "Add to Cart";

    addButton.addEventListener("click", () => {
      addToCart(product.id);
    });

    bottom.appendChild(price);
    bottom.appendChild(addButton);

    info.appendChild(category);
    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(bottom);

    card.appendChild(image);
    card.appendChild(info);

    productGrid.appendChild(card);
  });
}


// ========================================
// SEARCH PRODUCTS
// ========================================

document
  .getElementById("searchInput")
  .addEventListener("input", displayProducts);


// ========================================
// CATEGORY FILTER
// ========================================

document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", function () {
    document.querySelectorAll(".category-chip").forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

    activeCategory = this.dataset.category;

    displayProducts();
  });
});


// ========================================
// ADD TO CART
// ========================================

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
  displayCart();

  alert(product.name + " added to your cart.");
}


// ========================================
// CART DISPLAY
// ========================================

function displayCart() {
  const cartItems = document.getElementById("cartItems");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart = cart.filter(item =>
    products.some(product => product.id === item.id)
  );

  cart.forEach(item => {
    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return;

    const quantity = item.quantity;

    total += product.price * quantity;
    count += quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    image.onerror = function () {
      this.src =
        "https://placehold.co/100x120/211d17/d5b36a?text=RMY";
    };

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatMoney(product.price * quantity);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.textContent = "-";

    minus.addEventListener("click", () => {
      changeQuantity(product.id, -1);
    });

    const quantityText = document.createElement("span");
    quantityText.textContent = quantity;

    const plus = document.createElement("button");
    plus.textContent = "+";

    plus.addEventListener("click", () => {
      changeQuantity(product.id, 1);
    });

    controls.appendChild(minus);
    controls.appendChild(quantityText);
    controls.appendChild(plus);

    info.appendChild(title);
    info.appendChild(price);
    info.appendChild(controls);

    const remove = document.createElement("button");
    remove.className = "remove-button";
    remove.textContent = "Remove";

    remove.addEventListener("click", () => {
      removeFromCart(product.id);
    });

    cartItem.appendChild(image);
    cartItem.appendChild(info);
    cartItem.appendChild(remove);

    cartItems.appendChild(cartItem);
  });

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartTotal").textContent =
    formatMoney(total);

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Your cart is empty.";
    empty.className = "small-note";
    cartItems.appendChild(empty);
  }

  saveCart();
}


// ========================================
// CHANGE QUANTITY
// ========================================

function changeQuantity(productId, amount) {
  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }

  saveCart();
  displayCart();
}


// ========================================
// REMOVE FROM CART
// ========================================

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  displayCart();
}


// ========================================
// OPEN AND CLOSE CART
// ========================================

const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function openCart() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("show");
}

document.getElementById("cartOpen").addEventListener("click", openCart);

document.getElementById("cartClose").addEventListener("click", closeCart);

drawerBackdrop.addEventListener("click", closeCart);


// ========================================
// WHATSAPP CHECKOUT
// ========================================

function validWhatsAppNumber(number) {
  return /^234\d{10}$/.test(number);
}

document
  .getElementById("checkoutButton")
  .addEventListener("click", function () {

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!validWhatsAppNumber(WHATSAPP_NUMBER)) {
      alert(
        "Please replace WHATSAPP_NUMBER in app.js with the store's correct WhatsApp number."
      );
      return;
    }

    let message = "Hello RMY Hausa Fashion! I want to place an order:%0A%0A";

    let total = 0;

    cart.forEach(item => {
      const product = products.find(
        product => product.id === item.id
      );

      if (!product) return;

      const subtotal = product.price * item.quantity;
      total += subtotal;

      message +=
        encodeURIComponent(
          product.name +
          " | Quantity: " +
          item.quantity +
          " | " +
          formatMoney(subtotal)
        ) + "%0A";
    });

    message += "%0A" +
      encodeURIComponent("Total: " + formatMoney(total));

    const whatsappURL =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + message;

    window.open(whatsappURL, "_blank");
  });


// ========================================
// CONTACT WHATSAPP
// ========================================

document
  .getElementById("contactWhatsApp")
  .addEventListener("click", function () {

    if (!validWhatsAppNumber(WHATSAPP_NUMBER)) {
      alert(
        "Please set the store WhatsApp number inside app.js first."
      );
      return;
    }

    const message = encodeURIComponent(
      "Hello RMY Hausa Fashion. I would like to make an enquiry."
    );

    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message,
      "_blank"
    );
  });


// ========================================
// ADMIN DEMO PANEL
// ========================================

const adminModal = document.getElementById("adminModal");

document.getElementById("adminOpen").addEventListener("click", () => {
  adminModal.classList.add("show");
});

document.getElementById("adminClose").addEventListener("click", () => {
  adminModal.classList.remove("show");
});

adminModal.addEventListener("click", function (event) {
  if (event.target === adminModal) {
    adminModal.classList.remove("show");
  }
});


// ========================================
// ADD PRODUCT
// ========================================

document
  .getElementById("productForm")
  .addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("productName").value.trim();

    const category =
      document.getElementById("productCategory").value;

    const price = Number(
      document.getElementById("productPrice").value
    );

    const image =
      document.getElementById("productImage").value.trim();

    const description =
      document.getElementById("productDescription").value.trim();

    if (!name || !category || !Number.isFinite(price) || price <= 0) {
      alert("Please enter valid product details.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: name,
      category: category,
      price: price,
      image: image ||
        "https://placehold.co/600x750/211d17/d5b36a?text=RMY+FASHION",
      description: description
    };

    products.unshift(newProduct);

    try {
      saveProducts();
    } catch (error) {
      products.shift();
      alert("Could not save product. Browser storage may be full.");
      return;
    }

    displayProducts();

    this.reset();

    adminModal.classList.remove("show");

    alert("Product added to this browser's demo store.");
  });


// ========================================
// FOOTER YEAR
// ========================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ========================================
// START WEBSITE
// ========================================

displayProducts();
displayCart();

console.log("RMY Hausa Fashion is ready!");
