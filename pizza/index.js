"use strict";
let cashInRegister = 100;
let nextOrderId = 1;
let nextPizzaId = 1;
const orderQueue = [];
const menu = [
    { id: nextPizzaId++, name: "Margherita", price: 8 },
    { id: nextPizzaId++, name: "Pepperoni", price: 10 },
    { id: nextPizzaId++, name: "Hawaiian", price: 10 },
    { id: nextPizzaId++, name: "Veggie", price: 9 },
];
// Add a new pizza
function addNewPizza(pizzaObj) {
    const newPizza = {
        id: nextPizzaId++,
        ...pizzaObj
    };
    menu.push(newPizza);
}
// Place an order
function placeOrder(pizzaName) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName);
    if (!selectedPizza) {
        console.error(`${pizzaName} does not exist in the menu`);
        return;
    }
    cashInRegister += selectedPizza.price;
    const newOrder = {
        id: nextOrderId++,
        pizza: selectedPizza,
        status: "ordered"
    };
    orderQueue.push(newOrder);
    return newOrder;
}
// Complete an order
function completeOrder(orderId) {
    const order = orderQueue.find(order => order.id === orderId);
    if (!order) {
        console.error(`${orderId} was not found in the orderQueue`);
        return;
    }
    order.status = "completed";
    return order;
}
// Get pizza details by ID or name
const getPizzaDetail = (identifier) => {
    if (typeof identifier === "string") {
        return menu.find(pizzaObj => pizzaObj.name === identifier);
    }
    return menu.find(pizzaObj => pizzaObj.id === identifier);
};
// Add new pizzas
addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
addNewPizza({ name: "BBQ Chicken", price: 12 });
addNewPizza({ name: "Spicy Sausage", price: 11 });
// Place orders
placeOrder("Chicken Bacon Ranch");
placeOrder("Pepperoni");
// Complete orders
completeOrder(1);
placeOrder("Anchovy");
placeOrder("Veggie");
completeOrder(2);
// Display results
console.log("Menu:", menu);
console.log("Cash in register:", cashInRegister);
console.log("Order queue:", orderQueue);
console.log("Pizza details:", getPizzaDetail("Veggie"));
