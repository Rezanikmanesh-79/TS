type Pizza = {
    id: number
    name: string
    price: number
}

type Identifier = number|string 

type Order = {
    id: number
    pizza: Pizza
    status: "ordered" | "completed"
}
let cashInRegister = 100
let nextOrderId = 1
let nextPizzaId = 1
const orderQueue: Order[] = []

const menu: Pizza[] = [
    { id: nextPizzaId++, name: "Margherita", price: 8 },
    { id: nextPizzaId++, name: "Pepperoni", price: 10 },
    { id: nextPizzaId++, name: "Hawaiian", price: 10 },
    { id: nextPizzaId++, name: "Veggie", price: 9 },
]


function addNewPizza(pizzaObj: Pizza):void {
    pizzaObj.id=nextPizzaId++
    menu.push(pizzaObj)
}

function placeOrder(pizzaName: string):Order|undefined {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName)
    if (!selectedPizza) {
        console.error(`${pizzaName} does not exist in the menu`)
        return
    }
    cashInRegister += selectedPizza.price
    const newOrder: Order = { id: nextOrderId++, pizza: selectedPizza, status: "ordered" }
    orderQueue.push(newOrder)
    return newOrder
}

function completeOrder(orderId: number):Order | undefined {
    const order = orderQueue.find(order => order.id === orderId)
    if (!order) {
        console.error(`${orderId} was not found in the orderQueue`)
        return
    }
    order.status = "completed"
    return order
}



const getPizzaDetail = (identifier: Identifier):Pizza|undefined => {
    if (typeof identifier === "string") {
        return menu.find(pizzaObj => pizzaObj.name === identifier)
    } else {
        if (typeof identifier === "number") {
            return menu.find(pizzaObj =>pizzaObj.id === identifier)
        } else {
            throw new Error("Wrong input")
        }
    }
}


addNewPizza({name: "Chicken Bacon Ranch", price: 12 })
addNewPizza({name: "BBQ Chicken", price: 12 })
addNewPizza({name: "Spicy Sausage", price: 11 })

placeOrder("Chicken Bacon Ranch")
placeOrder("Pepperoni")
completeOrder(1)
placeOrder("Anchovy")
placeOrder("Veggie")
completeOrder(2)

console.log("Menu:", menu)
console.log("Cash in register:", cashInRegister)
console.log("Order queue:", orderQueue)
console.log(getPizzaDetail('Veggie'))