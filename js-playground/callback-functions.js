function doWork(task, callback) {
  console.log(`Doing : ${task}`);
  callback();
}

doWork("Fix the Pipes", () => {
  console.log("Work done");
});

//Sync vs async callbacks
//sync callbacks runs immediately
const numbers = [1, 2, 3];
numbers.forEach((x) => console.log(x * 2)); //arrow function inside foreach called immediately for each array value
//the function executes before the next line

//async callback runs later
setTimeout(() => {
  console.log("Running Later");
}, 1000);

console.log(
  "This line is after setTimeout inn the code, but runs before the setTimeouts delay completes",
);
