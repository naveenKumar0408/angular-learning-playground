function makeCounter() {
  let count = 0;
  return function callback() {
    count++;
    console.log(count);
  };
}

const counter = makeCounter();
setTimeout(counter, 1000);
setTimeout(counter, 2000);

console.log("Sync code and async code execution");
console.log("1 -- start");
setTimeout(() => {
  console.log("3 -- Timeout");
}, 0);
console.log("2 -- End");

console.log("Call stack in action");

function third() {
  console.log("Third Runs");
}
function second() {
  console.log("Second Runs");
  third();
}
function first() {
  console.log("first Runs");
  second();
}

first();

console.log("Microtasks queue vs Callback queue");
console.log("1 -- Synchronous start");
setTimeout(() => {
  console.log("4 --- setTimeout Callback");
}, 0);
Promise.resolve().then(() => {
  console.log("3 --- Promise callback");
});

console.log("2 --- Sync end");
