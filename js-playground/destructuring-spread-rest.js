//Spread Operator ...
let array1 = [1, 2, 3];
console.log("Before spreading original array", array1);

array1 = [...array1, 4, 5, 6];
console.log("After spreading original array", array1);

//Array and object destructuring
const user = {
  id: 1,
  name: "Alice",
  role: "Admin",
};
console.log("User object");

//using different property names without alias returns undefined
const { userId, username, userRole } = user;
const { id, name, role } = user;
//const { id, name, role } = {user};
console.log(
  "Unpacked user object with different Property names returns undefined",
  userId,
  username,
  userRole,
);
console.log("Unpacked user object with same Property names", id, name, role);
//Renaming while unpacking
const { id: newUserID, name: newUserName, role: newUserRole } = user;
console.log(
  "Unpacked user object with alias for Property names",
  newUserID,
  newUserName,
  newUserRole,
);
//Default values if Property doesnt exist in the object
const { id: newUserID1, name: newUserName1, role: newUserRole1, phone } = user;
console.log(
  "Unpacked user object with alias for Property names",
  newUserID1,
  newUserName1,
  newUserRole1,
  phone,
);
//Destructuring Nested Objects
const order = {
  id: 101,
  customer: {
    customerName: "Bob",
    address: { city: "London", postCode: "EC1" },
  },
};

const {
  customer: {
    customerName,
    address: { postCode },
  },
} = order;

console.log("Unpacked nested object to variables", customerName, postCode);

//Destucturing Arrays
const colors = ["red", "blue", "green"];
const [first, second, third] = colors;
console.log("destuctured array items", first, second, third);

//Rest in arrays
const [firstItem, ...LastItems] = colors;
console.log("Collecting items using rest", firstItem, LastItems);

//Spread Operator to combine arrays and objects and to add new items to the final result

const fruits = ["apple", "orange"];
const veggies = ["carrot", "onion"];
const foodArray = [fruits, veggies];
console.log(
  "Combining without ... just adds both arrays to a new array",
  foodArray,
);
const food = [...fruits, ...veggies, "millets", "sweets"];
console.log("Combined using ... and also added new items", food);

//spreading and merging objects
const defaults = { theme: "dark", lang: "En", fontSize: 14 };
const userPref = { theme: "light", fontSize: 20 };

//Merging two objects with same properties, the later object property values gets overridden by previous ones
const finalConfig = { ...defaults, ...userPref };
console.log("Merged Object", finalConfig);

//adding new property
const defaultUpdated = { ...defaults, updatedDate: Date.now() };
console.log("Added a new object propety", defaultUpdated);

//Spread and rest with Functions
function sum(...nums) {
  return nums.reduce((acc, item) => {
    return acc + item;
  }, 0);
}

const numbers = [1, 2, 3, 4, 5];
const total = sum(...numbers);
//The second function call rest collects the numbers array as one array item within an array
//[[numbers]] - [[1,2,3,4,5]] so reduce does string concat - 0 + [1,2,3,4,5] === "01,2,3,4,5" // string, not a number
const total1 = sum(numbers);
console.log("Sum of numbers using reduce, spread and rest", total);
console.log("Sum of numbers using reduce, spread and rest", total1);
