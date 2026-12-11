import { filterProducts } from "/catalog.js";

const products = [
  {
    id: "fieldnote-air",
    name: "Fieldnote Air",
    category: "work",
    badge: "Everyday favorite",
    description: "A light, lovely workhorse for wherever the day takes you.",
    specs: ["13.6” display", "All-day battery", "From 1.2 kg"],
    price: 1099,
    art: "fern",
  },
  {
    id: "daybreak-pro",
    name: "Daybreak Pro",
    category: "creative",
    badge: "For big ideas",
    description: "Extra room and power for the things you dream up.",
    specs: ["14.2” display", "Pro graphics", "16-hour battery"],
    price: 1799,
    art: "rose",
  },
  {
    id: "sidekick-13",
    name: "Sidekick 13",
    category: "work",
    badge: "Easy does it",
    description: "Your first call for notes, tabs, and getting it done.",
    specs: ["13.3” display", "Fast start-up", "From 1.3 kg"],
    price: 749,
    art: "blue",
  },
  {
    id: "afterhours-x",
    name: "Afterhours X",
    category: "gaming",
    badge: "Play on",
    description: "Smooth frames and serious power after the workday.",
    specs: ["16” high refresh", "Dedicated graphics", "RGB keyboard"],
    price: 1499,
    art: "plum",
  },
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#laptop-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const bagCount = document.querySelector(".bag-count");
const bagButton = document.querySelector(".bag-button");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeCategory = "all";
let itemsInBag = 0;

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const art = document.createElement("div");
  art.className = `product-art product-art--${product.art}`;
  art.setAttribute("aria-hidden", "true");
  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.badge;
  const laptop = document.createElement("div");
  laptop.className = "product-laptop";
  laptop.innerHTML = '<div class="product-screen"></div><div class="product-base"></div>';
  art.append(badge, laptop);

  const info = document.createElement("div");
  info.className = "product-info";
  const topline = document.createElement("div");
  topline.className = "product-topline";
  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;
  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = `$${product.price.toLocaleString("en-US")}`;
  topline.append(name, price);

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;
  const specs = document.createElement("p");
  specs.className = "product-specs";
  specs.textContent = product.specs.join(" · ");
  const addButton = document.createElement("button");
  addButton.className = "add-button";
  addButton.type = "button";
  addButton.textContent = "Add to bag +";
  addButton.setAttribute("aria-label", `Add ${product.name} to bag`);
  addButton.addEventListener("click", () => {
    itemsInBag += 1;
    bagCount.textContent = String(itemsInBag);
    bagButton.setAttribute("aria-label", `Shopping bag, ${itemsInBag} ${itemsInBag === 1 ? "item" : "items"}`);
  });

  info.append(topline, description, specs, addButton);
  card.append(art, info);
  return card;
}

function renderProducts() {
  const visibleProducts = filterProducts(products, {
    category: activeCategory,
    query: searchInput.value,
  });
  grid.replaceChildren(...visibleProducts.map(createProductCard));
  resultsCount.textContent = `Showing ${visibleProducts.length} of ${products.length} laptops`;
  emptyState.hidden = visibleProducts.length > 0;
  grid.hidden = visibleProducts.length === 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
renderProducts();
