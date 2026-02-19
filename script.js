let menuItems = [
    { name: "Burger", price: 80, img: "burger.jpg" },
    { name: "Pizza", price: 120, img: "pizza.jpg" },
    { name: "Sandwich", price: 60, img: "sandwich.jpg" },
    { name: "Pasta", price: 100, img: "pasta.jpg" },
    { name: "Cold Coffee", price: 50, img: "coffee.jpg" },
    { name: "French Fries", price: 70, img: "fries.jpg" }
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Load Menu
if (document.getElementById("menu")) {
    let menuDiv = document.getElementById("menu");

    menuItems.forEach((item, index) => {
        menuDiv.innerHTML += `
            <div class="card">
                <img src="${item.img}">
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
                <button onclick="addToCart(${index})">Add</button>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(index) {
    cart.push(menuItems[index]);
    document.getElementById("cartCount").innerText = "Cart: " + cart.length;
    displayCart();
}

// Display Cart
function displayCart() {
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    cart.forEach(item => {
        cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    });
}

// Place Order
function placeOrder() {

    let time = document.getElementById("pickupTime").value;

    if (cart.length === 0 || time === "") {
        alert("Add items & select time!");
        return;
    }

    let order = {
        items: cart,
        time: time,
        status: "Preparing"
    };

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    document.getElementById("cartCount").innerText = "Cart: 0";
    document.getElementById("cartItems").innerHTML = "";
    document.getElementById("orderStatus").innerText = "Order Placed! Status: Preparing";

}

// Admin Login
function loginAdmin() {

    let pass = document.getElementById("adminPass").value;

    if (pass === "admin123") {
        document.querySelector(".adminLogin").classList.add("hidden");
        document.getElementById("adminPanel").classList.remove("hidden");
        displayOrders();
    } else {
        alert("Wrong Password!");
    }
}

// Display Orders
function displayOrders() {

    let list = document.getElementById("ordersList");
    list.innerHTML = "";

    orders.forEach((order, index) => {

        list.innerHTML += `
            <div class="orderBox">
                <p><strong>Pickup:</strong> ${order.time}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <button onclick="markReady(${index})">Mark Ready</button>
            </div>
        `;
    });
}

// Mark Ready
function markReady(index) {
    orders[index].status = "Ready";
    localStorage.setItem("orders", JSON.stringify(orders));
    displayOrders();
}
