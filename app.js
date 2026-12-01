const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Mechanical Keyboard",
    category: "electronics",
    price: 3499,
    description: "Compact 75% wireless mechanical keyboard with tactile switches and dual-mode connectivity.",
    specs: ["Bluetooth 5.1 & USB-C", "Hot-swappable switches", "4000mAh rechargeable battery"]
  },
  {
    id: 2,
    name: "Minimalist Desk Mat",
    category: "accessories",
    price: 899,
    description: "Smooth water-resistant desk pad designed for precision mouse tracking and wrist comfort.",
    specs: ["80cm x 40cm dimensions", "Stitched anti-fray edges", "Non-slip natural rubber base"]
  },
  {
    id: 3,
    name: "Warm Ambient Desk Lamp",
    category: "home",
    price: 1799,
    description: "Stepless dimmable LED lamp with warm-to-neutral color temperature control for study or work.",
    specs: ["3 color temperatures", "Touch brightness slider", "Low-glare diffuser"]
  },
  {
    id: 4,
    name: "USB-C Multiport Hub",
    category: "electronics",
    price: 2299,
    description: "Expand a single laptop port into HDMI, USB-A, SD card slots, and pass-through charging.",
    specs: ["4K@60Hz HDMI output", "3x USB 3.2 ports", "Up to 100W PD charging"]
  },
  {
    id: 5,
    name: "Cable Organizer Pouch",
    category: "accessories",
    price: 649,
    description: "Structured travel pouch with elastic loops and mesh pockets for chargers and adapters.",
    specs: ["Water-repellent fabric", "Dual-zipper opening", "Fits power bricks & cables"]
  },
  {
    id: 6,
    name: "Ceramic Pour-Over Mug Set",
    category: "home",
    price: 1299,
    description: "Heat-retaining stoneware mug paired with a matching dripper for everyday desk brews.",
    specs: ["350ml capacity", "Dishwasher safe", "Matte glaze finish"]
  }
];

const catalogContainer = document.getElementById("catalog-container");
const productGrid = document.getElementById("product-grid");
const modal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("modal-close-btn");

const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");
const modalSpecs = document.getElementById("modal-specs");

let lastFocusedElement = null;

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderProducts(category = "all") {
  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === category);

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p>No products found in this category.</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card" data-category="${product.category}">
        <div>
          <span class="product-badge">${product.category}</span>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        <button type="button" class="details-btn" data-id="${product.id}">
          View Details
        </button>
      </article>
    `
    )
    .join("");
}

function setActiveFilterButton(activeBtn) {
  const buttons = catalogContainer.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => btn.classList.toggle("active", btn === activeBtn));
}

function openProductModal(productId, triggerEl) {
  const product = PRODUCTS.find((item) => item.id === Number(productId));
  if (!product) return;

  lastFocusedElement = triggerEl || document.activeElement;

  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalPrice.textContent = formatPrice(product.price);
  modalDescription.textContent = product.description;
  modalSpecs.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join("");

  modal.hidden = false;
  closeModalBtn.focus();
}

function closeProductModal() {
  modal.hidden = true;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

// Single Delegated Click Listener on Catalog Container
catalogContainer.addEventListener("click", (event) => {
  const filterBtn = event.target.closest(".filter-btn");
  if (filterBtn) {
    const selectedCategory = filterBtn.dataset.category;
    setActiveFilterButton(filterBtn);
    renderProducts(selectedCategory);
    return;
  }

  const detailsBtn = event.target.closest(".details-btn");
  if (detailsBtn) {
    openProductModal(detailsBtn.dataset.id, detailsBtn);
  }
});

// Close modal on close button click
closeModalBtn.addEventListener("click", closeProductModal);

// Close modal when clicking outside the modal dialog
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeProductModal();
  }
});

// Close modal on Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeProductModal();
  }
});

// Initial render
renderProducts("all");