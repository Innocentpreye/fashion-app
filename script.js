// ================= NAVBAR SCROLL EFFECT =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});


// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// ================= ACTIVE NAV LINK =================

const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


// ================= NEWSLETTER =================

const newsletterForm = document.querySelector(".newsletter-form");
const subscribeMessage = document.getElementById("subscribeMessage");

newsletterForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const emailInput = newsletterForm.querySelector("input");
  const emailValue = emailInput.value.trim();

  if (!emailValue.includes("@")) {
    showMessage("Please enter a valid email.", "error");
    return;
  }

  showMessage("Subscribing...", "loading");

  setTimeout(() => {
    showMessage("Welcome to NOIRÉ. You’re now subscribed.", "success");
    newsletterForm.reset();
  }, 1000);
});

function showMessage(text, type) {
  subscribeMessage.textContent = text;

  if (type === "success") subscribeMessage.style.color = "#4CAF50";
  if (type === "error") subscribeMessage.style.color = "#ff4d4d";
  if (type === "loading") subscribeMessage.style.color = "#aaa";
}


// ================= FADE IN ON SCROLL =================

const fadeSections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

fadeSections.forEach(section => {
  observer.observe(section);
});


// ================= PRODUCT MODAL =================

const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const addToCartBtn = document.getElementById("addToCartBtn");

const productCards = document.querySelectorAll(".product-card");

let selectedProduct = null;

productCards.forEach(card => {
  card.addEventListener("click", () => {

    selectedProduct = {
      name: card.dataset.name,
      price: Number(card.dataset.price),
      image: card.dataset.image,
      description: card.dataset.description,
      quantity: 1
    };

    modal.style.display = "flex";

    modalImage.src = selectedProduct.image;
    modalTitle.textContent = selectedProduct.name;
    modalDescription.textContent = selectedProduct.description;
    modalPrice.textContent = "$" + selectedProduct.price;
  });
});

closeModal.addEventListener("click", () => modal.style.display = "none");

window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});


// ================= CART SYSTEM (WITH QUANTITY) =================

const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("noireCart")) || [];

function updateCartUI() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <div>
        <p>${item.name}</p>
        <small>$${item.price} x ${item.quantity}</small>
      </div>
      <div class="cart-controls">
        <button onclick="changeQty(${index}, -1)">−</button>
        <button onclick="changeQty(${index}, 1)">+</button>
      </div>
    `;

    cartItemsContainer.appendChild(div);
  });

  cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartTotal.textContent = total;

  localStorage.setItem("noireCart", JSON.stringify(cart));
}

function changeQty(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCartUI();
}

addToCartBtn.addEventListener("click", () => {
  if (!selectedProduct) return;

  const existing = cart.find(item => item.name === selectedProduct.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(selectedProduct);
  }

  updateCartUI();
  modal.style.display = "none";
  cartSidebar.classList.add("open");
});

cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

updateCartUI();