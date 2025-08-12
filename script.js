const products = [
    { id: 1, name: "Smartphone", category: "electronics", price: 500, rating: 4.5, image: "mobile.png" },
    { id: 2, name: "Laptop", category: "electronics", price: 1200, rating: 4.8, image: "4d953637-f60e-4fca-91d7-c34d32d012b7-removebg-preview.png" },
    { id: 3, name: "T-shirt", category: "clothing", price: 20, rating: 4.2, image: "j (2).jpeg" },
    { id: 4, name: "Microwave", category: "home", price: 150, rating: 4.3, image: "microwave.png" },
    { id: 5, name: "Jeans", category: "clothing", price: 40, rating: 4.1, image: "jeans.png" },
    { id: 6, name: "Vacuum Cleaner", category: "home", price: 100, rating: 3.9, image: "create-vacuum-cleaner-image-to-put-on-card-item-with--removebg-preview.png" }
];

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const sortRating = document.getElementById("sortRating");

function displayProducts(items) {
    productGrid.innerHTML = "";
    if (items.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }
    items.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <p class="rating">⭐ ${product.rating}</p>
                <p>Category: ${product.category}</p>
            </div>
        `;
    });
}

function filterAndSort() {
    let filtered = [...products];

    // Category filter
    const category = categoryFilter.value;
    if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
    }

    // Price filter
    const maxPrice = parseFloat(priceFilter.value);
    if (!isNaN(maxPrice)) {
        filtered = filtered.filter(p => p.price <= maxPrice);
    }

    // Sort by rating
    const sortValue = sortRating.value;
    if (sortValue === "high") {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === "low") {
        filtered.sort((a, b) => a.rating - b.rating);
    }

    displayProducts(filtered);
}

// Event listeners
categoryFilter.addEventListener("change", filterAndSort);
priceFilter.addEventListener("input", filterAndSort);
sortRating.addEventListener("change", filterAndSort);

// Initial display
displayProducts(products);
