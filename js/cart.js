
"use strict";

const CART_KEY = "shoppora_cart";

// GET CART
function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

// SAVE CART
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

// ADD TO CART
function addToCart(productId) {
    const product = products.find(
        item => Number(item.id) === Number(productId)
    );

    if (!product) {
        alert("Product not found.");
        return;
    }

    const cart = getCart();

    const existingItem = cart.find(
        item => Number(item.id) === Number(productId)
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);

    alert(product.name + " added to cart.");
}

// REMOVE ITEM
function removeFromCart(productId) {
    const cart = getCart().filter(
        item => Number(item.id) !== Number(productId)
    );

    saveCart(cart);
    renderCart();
}

// UPDATE QUANTITY
function updateQuantity(productId, quantity) {
    const cart = getCart();

    const item = cart.find(
        product => Number(product.id) === Number(productId)
    );

    if (!item) return;

    const newQuantity = Number(quantity);

    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    item.quantity = newQuantity;

    saveCart(cart);
    renderCart();
}

// CALCULATE TOTAL
function calculateCartTotal() {
    return getCart().reduce((total, item) => {
        return total + Number(item.price) * Number(item.quantity);
    }, 0);
}

// FORMAT PRICE
function formatPrice(price) {
    return "KSh " + Number(price).toLocaleString("en-KE");
}

// UPDATE CART COUNT
function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((total, item) => {
        return total + Number(item.quantity);
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count;
    });
}

// RENDER CART
function renderCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-message">
                <h2>Your cart is empty</h2>
                <p>You haven't added any products yet.</p>
                <a href="shop.html" class="btn btn-primary">
                    Start Shopping
                </a>
            </div>
        `;

        if (totalElement) {
            totalElement.textContent = formatPrice(0);
        }

        updateCartCount();
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
                class="cart-item-image"
            >

            <div class="cart-item-details">
                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <div class="cart-quantity">

                    <button
                        type="button"
                        onclick="updateQuantity(${item.id}, ${item.quantity - 1})"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        onclick="updateQuantity(${item.id}, ${item.quantity + 1})"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

                <button
                    type="button"
                    class="remove-cart-item"
                    onclick="removeFromCart(${item.id})"
                >
                    Remove
                </button>
            </div>

            <strong class="cart-item-subtotal">
                ${formatPrice(item.price * item.quantity)}
            </strong>

        </div>
    `).join("");

    if (totalElement) {
        totalElement.textContent = formatPrice(calculateCartTotal());
    }

    updateCartCount();
}

// INITIALIZE CART
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    renderCart();
});
