
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 3500,
        category: "Electronics",
        image: "images/headphones.jpg"
    },
    {
        id: 2,
        name: "Classic Fashion Handbag",
        price: 2800,
        category: "Fashion",
        image: "images/handbag.jpg"
    },
    {
        id: 3,
        name: "Smart Wrist Watch",
        price: 4200,
        category: "Electronics",
        image: "images/watch.jpg"
    },
    {
        id: 4,
        name: "Luxury Running Sneakers",
        price: 4500,
        category: "Fashion",
        image: "images/sneakers.jpg"
    },
    {
        id: 5,
        name: "Modern Home Lamp",
        price: 1900,
        category: "Home",
        image: "images/lamp.jpg"
    },
    {
        id: 6,
        name: "Skincare Collection",
        price: 2200,
        category: "Beauty",
        image: "images/skincare.jpg"
    },
    {
        id: 7,
        name: "Modern Sunglasses",
        price: 1500,
        category: "Fashion",
        image: "images/sunglasses.jpg"
    },
    {
        id: 8,
        name: "Portable Bluetooth Speaker",
        price: 2600,
        category: "Electronics",
        image: "images/speaker.jpg"
    }
];

function formatPrice(price) {
    return "KSh " + Number(price).toLocaleString("en-KE");
}

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}
