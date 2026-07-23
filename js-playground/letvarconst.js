// const a = 10;
// //a = 20;
// const obj1 = {
//   name: "Test",
//   age: 20,
// };
// console.log(obj1);

// const arr1 = [1, 2, 3];
// arr1.push(4);
// console.log(arr1);

// //arr1 = [];
// //console.log(arr1);

// const arr2 = [1, "hey", obj1];

// obj1.name = "New Name";
// obj1.age = 30;

// console.log(obj1);

// //obj1 = {};
// let x = 10;
// console.log(x);

// x = 50;
// console.log(x);

if (true) {
  var leaky = "I escape the block"; // function-scoped
}
console.log(leaky); // 'I escape the block' — leaked out! n

if (true) {
  let leaky1 = "Let Variable";
  console.log(leaky1);
}
console.log(leaky1);

if (true) {
  const leaky2 = "Const variable";
}
console.log(leaky2);
