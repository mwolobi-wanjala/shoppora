document.addEventListener("DOMContentLoaded", () => {
    const featuredContainer = document.getElementById("featured-products");

    if (typeof products === "undefined" || !featuredContainer) {
        return;
    }

    function displayFeaturedProducts() {
        const featuredProducts = products.slice(0, 8);

        featuredContainer.innerHTML = featuredProducts.map(product => `
            <div class="product-card">
                <a href="product.html?id=${product.id}" class="product-image-link">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        onerror="this.src='images/placeholder.png'"
                    >
                </a>

                <div class="product-info">
                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        <a href="product.html?id=${product.id}">
                            ${product.name}
                        </a>
                    </h3>

                    <div class="product-price">
                        ${formatPrice(product.price)}
                    </div>

                    <div class="product-actions">
                        <button
                            class="btn btn-primary add-to-cart-btn"
                            data-product-id="${product.id}"
                        >
                            Add to Cart
                        </button>

                        <a
                            href="product.html?id=${product.id}"
                            class="btn btn-outline"
                        >
                            View
                        </a>
                    </div>
                </div>
            </div>
        `).join("");
    }

    displayFeaturedProducts();

    featuredContainer.addEventListener("click", event => {
        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        if (typeof addToCart === "function") {
            addToCart(productId);

            const originalText = button.textContent;
            button.textContent = "Added!";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 1200);
        }
    });
});