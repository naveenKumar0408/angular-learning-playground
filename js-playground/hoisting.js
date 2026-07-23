"use strict"; // Enable strict mode for the whole script
console.log("this at the top level", this);

let x = 3.14;
console.log(x);

console.log(z);
var z = 5;
console.log(z);

console.log(y);
const y = 3;
console.log(y);

greet();
function greet() {
  console.log("HI");
}

sayBye();
var sayBye = function () {
  console.log("Bye");
};
