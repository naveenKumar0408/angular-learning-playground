const prices = [10, 20, 30, 40];
console.log("original array", prices);
//old way - manual loop
const doubled = [];
for (let i = 0; i < prices.length; i++) {
  doubled.push(prices[i] * 2);
}
console.log("Updated array using manual for loop", doubled);
const tripleMap = prices.map((x) => x * 3);
console.log("Updated array using map method", tripleMap);

//Transforming array of objects using map
const users = [
  { id: 1, firstName: "Alice", lastName: "Smith" },
  { id: 2, firstName: "Bob", lastName: "Jones" },
  { id: 3, firstName: "Jane", lastName: "Doe" },
  { id: 4, firstName: "Bruce", lastName: "Almighty" },
];

const displayNames = users.map((user) => ({
  id: user.id,
  fullName: `${user.firstName} ${user.lastName}`,
  initials: `${user.firstName[0]} ${user.lastName[0]}`,
}));

console.log(displayNames);

//Filter
const products = [
  { id: 1, name: "Book", price: 15, instock: true },
  { id: 2, name: "Pen", price: 25, instock: true },
  { id: 3, name: "Paper", price: 45, instock: false },
  { id: 4, name: "Lamp", price: 85, instock: false },
  { id: 5, name: "Clip", price: 5, instock: false },
];

const instockProducts = products.filter((x) => x.instock);
console.log(instockProducts);
const lessPriceProducts = products.filter((x) => x.price < 20);
console.log(lessPriceProducts);
const instockAndAffordable = products.filter((x) => x.instock && x.price < 20);
console.log(instockAndAffordable);

const truthyFiltered = [0, 1, false, 2, "", 3, null, undefined].filter(Boolean);
console.log(truthyFiltered);

//Reduce
const cartItems = [
  { name: "Book", price: 15, quantity: 2 },
  { name: "Pen", price: 5, quantity: 5 },
  { name: "Paper", price: 25, quantity: 10 },
];

//sum the total price in the cart

const totalPrice = cartItems.reduce((accumulator, item) => {
  return accumulator + item.price * item.quantity;
}, 0);

console.log(totalPrice);

//reduce to a new Object
const orders = [
  { id: 1, status: "pending" },
  { id: 2, status: "complete" },
  { id: 3, status: "complete" },
  { id: 4, status: "pending" },
  { id: 5, status: "failed" },
];

const groupedItemsBasedOnStatus = orders.reduce((acc, order) => {
  //if status key doesn't exist yet, create it
  if (!acc[order.status]) acc[order.status] = [];
  acc[order.status].push({ id: order.id });
  return acc;
}, {});
console.log(groupedItemsBasedOnStatus);
