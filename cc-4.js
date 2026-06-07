const products = [
    { name: "Phone", category: "Electronics", price: 1000, inventory: 10 },
    {name:"Pants", category:"Apparel", price: 80, inventory: 30},
    { name: "Chips", category: "Groceries", price: 3, inventory: 40 },
    { name: "Book", category: "Books", price: 40, inventory: 50 },
    { name: "Soap", category: "Household", price: 150, inventory: 20 }
];
for (const product of products) {
    let discountrate = 0;
    switch (product.category) {
        case "Electronics":
            discountrate = 0.20;
            break;
        case "Apparel":
            discountrate = 0.15;
            break;
        case "Groceries":
            discountrate = 0.10;
            break;
        case "Household":
            discountrate = 0.10;
            break;
        default:
            discountrate = 0.00;

    }
    product.discountedPrice = product.price * (1 - discountrate);
}
let customertype = "Student";
let extradiscount = 0;
if (customertype === "Student") {
    extradiscount = 0.05;
} 
else if (customertype === "Senior") {
    extradiscount = 0.07;
} 
else { extradiscount = 0.00;
}
for (let i =1; i <=3; i++){
    let carttotal = 0;
    for (let product of products) {
        let finalprice = product.discountedPrice * (1 - extradiscount);
        carttotal += finalprice;
        product.inventory -= 1;
    }
    console.log("Customer" + i + " Total: $" + carttotal.toFixed(2));
}
console.log("Single Product Details:");
for (let key in products[0]) {
    console.log(key + ": " + products[0][key]);
}
console.log("Updated Inventory:");
for (let product of products) {
    for (let [key, value] of Object.entries(product)) {
        console.log(key + ": " + value);
    }
}