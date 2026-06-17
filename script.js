// script.js - Keranjang Belanja (vanilla JavaScript)

// ============================================
// DATA PRODUK (12 produk dengan gambar dari Unsplash)
// ============================================
const products = [
  {
    id: 1,
    name: "Sepatu Sport Pria",
    price: 450000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "Tas Ransel Kulit",
    price: 320000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Jam Tangan Analog",
    price: 275000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "Kacamata Hitam",
    price: 190000,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 5,
    name: "Jaket Denim Pria",
    price: 420000,
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 6,
    name: "Headphone Bluetooth",
    price: 560000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 7,
    name: "Dompet Kulit Pria",
    price: 150000,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 8,
    name: "Kaos Polos Premium",
    price: 89000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 9,
    name: "Celana Chino Pria",
    price: 210000,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 10,
    name: "Smart Watch Sport",
    price: 680000,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 11,
    name: "Botol Minum Tumbler",
    price: 125000,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&auto=format",
  },
];

// ============================================
// STATE KERANJANG
// ============================================
let cart = [];

// ============================================
// DOM ELEMENTS
// ============================================
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const cartIcon = document.getElementById("cartIcon");
const cartClose = document.getElementById("cartClose");
const checkoutBtn = document.getElementById("checkoutBtn");

// ============================================
// FUNGSI RENDER PRODUK
// ============================================
function renderProducts() {
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-price">Rp ${product.price.toLocaleString("id-ID")}</div>
        <button class="add-to-cart" data-id="${product.id}">
          <i class="fas fa-plus-circle"></i> Tambah
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });

  // Event listener untuk tombol "Tambah ke Keranjang"
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const id = parseInt(this.dataset.id);
      const product = products.find((p) => p.id === id);
      if (product) addToCart(product);
    });
  });
}

// ============================================
// FUNGSI KERANJANG
// ============================================

// Tambah produk ke keranjang
function addToCart(product) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  openCartSidebar();
}

// Hapus item dari keranjang
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();

  if (cart.length === 0) {
    closeCartSidebar();
  }
}

// Update UI keranjang
function updateCartUI() {
  // Hitung total item
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  // Render daftar item di sidebar
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div style="text-align:center; color:#94a3b8; margin-top:2rem; padding:1rem;">
        <i class="fas fa-shopping-bag" style="font-size:2.5rem; display:block; margin-bottom:0.8rem; opacity:0.5;"></i>
        Keranjang kosong
      </div>
    `;
    cartTotalPrice.textContent = "Rp 0";
  } else {
    let html = "";
    let totalPrice = 0;

    cart.forEach((item) => {
      const subtotal = item.price * item.qty;
      totalPrice += subtotal;

      html += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="cart-item-price">Rp ${subtotal.toLocaleString("id-ID")}</span>
              <span style="font-size:0.75rem; color:#64748b;">x${item.qty}</span>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotalPrice.textContent = `Rp ${totalPrice.toLocaleString("id-ID")}`;

    // Event listener untuk tombol hapus di keranjang
    document.querySelectorAll(".cart-item-remove").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        const id = parseInt(this.dataset.id);
        removeFromCart(id);
      });
    });
  }
}

// ============================================
// FUNGSI BUKA/TUTUP SIDEBAR
// ============================================

function openCartSidebar() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCartSidebar() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ============================================
// EVENT LISTENERS
// ============================================

// Buka/tutup keranjang via icon
cartIcon.addEventListener("click", function () {
  if (cartSidebar.classList.contains("open")) {
    closeCartSidebar();
  } else {
    openCartSidebar();
  }
});

// Tutup via overlay
cartOverlay.addEventListener("click", closeCartSidebar);

// Tutup via tombol close
cartClose.addEventListener("click", closeCartSidebar);

// Checkout
checkoutBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  // Simulasi checkout
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (confirm(`Checkout ${itemCount} item dengan total Rp ${total.toLocaleString("id-ID")}?`)) {
    alert("✅ Terima kasih! Pesanan Anda sedang diproses.");
    cart = [];
    updateCartUI();
    closeCartSidebar();
  }
});

// ============================================
// INISIALISASI
// ============================================
renderProducts();
updateCartUI();
