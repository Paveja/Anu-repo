export function filterProducts(products, { category = "all", query = "" } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const searchableText = `${product.name} ${product.description} ${product.specs.join(" ")}`.toLocaleLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });
}
