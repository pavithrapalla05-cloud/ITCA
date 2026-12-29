
const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

// 1. Display all products
function displayProducts() {
    console.log("\n--- Available Products ---");

    products.forEach(product => {
        console.log(
            product.id + ". " + product.name +
            " - Rs." + product.price +
            " | Stock: " + product.stock
        );
    });
}

// 2. Get only product names
function getProductNames() {
    return products.map(product => product.name);
}

// 3. Filter products by price
function filterByPrice(maxPrice) {
    return products.filter(product => product.price <= maxPrice);
}

// 4. Find product by ID
function findProduct(id) {
    return products.find(product => product.id === id);
}

// 5. Add product to cart
function addToCart(id) {
    const product = findProduct(id);

    if (product === undefined) {
        console.log("Product not found");
    }
    else if (product.stock <= 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

// 6. Display cart
function displayCart() {
    console.log("\n--- Shopping Cart ---");

    if (cart.length === 0) {
        console.log("Cart is empty");
        return;
    }

    cart.forEach((item, index) => {
        const { name, price } = item;
        console.log((index + 1) + ". " + name + " - Rs." + price);
    });
}

// 7. Calculate subtotal
function calculateTotal() {
    let total = 0;

    for (let item of cart) {
        total = total + item.price;
    }

    return total;
}

// 8. Generate bill
function generateBill() {
    const subtotal = calculateTotal();
    const discount = subtotal * 0.10;
    const finalTotal = subtotal - discount;

    console.log("\n--- Final Bill ---");
    console.log("Subtotal: Rs." + subtotal.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

// TEST THE PROJECT

displayProducts();

console.log("\nProduct Names:", getProductNames());

console.log("\nAffordable Products:");
console.log(filterByPrice(2000));

console.log("\n--- Adding Products ---");
addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);

displayCart();

generateBill();

console.log("\n--- Stock Verification ---");
console.log("Mouse stock:", findProduct(2).stock);
console.log("Keyboard stock:", findProduct(3).stock);
console.log("Cart length:", cart.length);
