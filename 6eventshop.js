import { EventEmitter } from 'events';

let products = [
    { id: 1, name: "laptop", price: 35000, stock: 9 },
    { id: 2, name: "smartwatch", price: 3000, stock: 11 },
    { id: 3, name: "phone", price: 15000, stock: 12 }
];

function placeorder(user, productid, quantity) {
    let order = new EventEmitter();

    let product = products.find(p => p.id === productid);

    if (!product || product.stock < quantity) {
        console.log("order failed");
        return;
    }

    order.on("orderevent", (user, product, quantity) => {
        console.log(`email confirmation sent to ${user} for order of ${product.name} , quantity ${quantity}`);
    });

    order.on("orderevent", (user, product, quantity) => {
        console.log(`Bill generated for ${user}, product: ${product.name}, price: ${product.price}, quantity: ${quantity}` );
    });


    order.on("orderevent", (user, product, quantity) => {
        product.stock -= quantity;
        console.log(`Updated stock for ${product.name}: ${product.stock}`);
    });
    
    order.emit("orderevent", user, product, quantity);
}

placeorder("raza", 1, 2);

placeorder("shoeb",3,5)
