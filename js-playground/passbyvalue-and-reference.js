let a = 10;
console.log("a before", a);

let b = a;
console.log(b);

a = 15;
console.log("a after", a);
const x = 10;
console.log("x before", x);

const y = x;
console.log(y);

// x = 15;
// console.log("x after", x);
let user = {};
let user1 = user;
user = {};
user1 = [];

//mutation and reassignment of a const object
const config = { theme: "light", lang: "En" };
console.log("const config object before", config);
config.theme = "dark"; //mutation const object property
console.log("same const config object after updating", config);

//Immutable pattern - creating a copy of the object using ...
const config2 = { theme: "light", lang: "En" };
console.log("const config2 object before", config2);

const newConfig2 = { ...config2, theme: "new Theme" };
console.log("New const config object", newConfig2);
