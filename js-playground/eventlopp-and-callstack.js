//Global EC Creation phase - scans Global code - sees makeCounter function declaration(fully hoisted)
//and const counter variable declaration(counter hoisted but in TDZ)

function makeCounter() {
  //declared - Hoisted but nothing on the callstack yet
  let count = 0; //When makeCounter runs, new EC is created for makeCounter and count is born here with value 0

  //function callback is invisible to the JS engine until makeCounter actually runs
  return function callback() {
    //the returned callback function has a live reference to the count variable
    count++;
    console.log(count); //inner function referencing variable from outer scope so
    //it creates a closure backpack and packs the count variable inside it
  };
}

const counter = makeCounter(); //makeCounter function is called so it is placed in the call stack [global,makeCounter()]
//anc counter now holds the inner callback function which is returned by the makeCounter
//after makeCounter completes it would be popped of the callstack [global], and count variable should be garbage collected but
//count varaible is still referenced by the closure of the inner function

setTimeout(counter, 1000); //setTimeout runs and is passed to web api
setTimeout(counter, 2000);

console.log("Sync code and async code execution"); //Sync func executes from top to bottom

console.log("1 -- start"); //call stack runs immediately

setTimeout(() => {
  //callback function passed as arg to the setTimeout web api function which holds the callback
  //function until the timer is done and then puts this function into the callback queue
  console.log("3 -- Timeout");
}, 0); //Even with 0 ms delay it still waits to be executed until the call stack is empty

console.log("2 -- End");

//-----------------------------

console.log("Call stack in action");

function third() {
  //third function starts executing
  console.log("Third Runs"); //prints the message and pops of from the stack once done
  //stack [global,first,second,third] -> [global,first,second]
}
function second() {
  //second starts executing
  console.log("Second Runs"); //prints the message
  third(); //third function is invoked so pushed to the stack [global,first,second,third]
  //after execution [global,first,second] -> [global,first]
}
function first() {
  //first starts executing
  console.log("first Runs"); //Prints the message
  second(); //Second method is called so pushed to the stack [global,first,second]

  //after execution [global,first] -> [global]
}

first(); //stack starts [global] and first method is called so its put on the call stack and starts executing

console.log("Microtasks queue vs Callback queue");
console.log("1 -- Synchronous start");
setTimeout(() => {
  console.log("4 --- setTimeout Callback");
}, 0);
Promise.resolve().then(() => {
  console.log("3 --- Promise callback");
});

console.log("2 --- Sync end");
