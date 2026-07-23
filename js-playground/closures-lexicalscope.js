function createGreeting() {
  const message = "Hello";
  function greet() {
    //this is the closure
    console.log("This is variable from outer Scope ", message);
  }
  return greet;
}
const greetVar = createGreeting();
greetVar();

//Each function call gets its own Backpack
function makeCounter() {
  //Main function returns an Object with two Functions
  let count = 0; //Variable is packed into the backpack of increment and value functions which is returned
  return {
    increment() {
      count++;
    },
    value() {
      return count;
    },
  };
}

const counterA = makeCounter(); //Main Function assigned to a variable which returns the object so with two functions
const counterB = makeCounter();

counterA.increment();
console.log(counterA.value());
counterA.increment();
console.log(counterA.value());

counterB.increment();
console.log(counterB.value());

console.log(this.value());
