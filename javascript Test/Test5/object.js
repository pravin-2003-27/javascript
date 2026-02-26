// Que .1 You are given an array of student objects:
// let students = [
// { name: "Amit", marks: 85 },
// { name: "Sneha", marks: 92 },
// { name: "Rohit", marks: 76 }
// ];
// 1. Write a function to return the highest scoring student’s name


let students = [
{ name: "Amit", marks: 85 },
{ name: "Sneha", marks: 92 },
{ name: "Rohit", marks: 76 }
];
let topStudent = students.reduce((a, b) => (a.marks >b.marks) ? a : b);
console.log(topStudent.name +  "="  +topStudent.marks);


// Que .2 Shopping Cart Total
// Given a shopping cart array:
// let cart = [
// { item: "Shirt", price: 500, qty: 2 },
// { item: "Jeans", price: 1200, qty: 1 },
// { item: "Shoes", price: 2000, qty: 1 }
// ];
// 2. Write a function to calculate the total bill amount

let cart = [
{ item: "Shirt", price: 500, qty: 2 },
{ item: "Jeans", price: 1200, qty: 1 },
{ item: "Shoes", price: 2000, qty: 1 }
];
function calculateTotal(cart) {
  return cart.reduce((total, product) => {
    return total + (product.price * product.qty);
  }, 0);
}
console.log("Total Bill: ₹" + calculateTotal(cart));


// Que .3 Group Employees by Department
// Input:
// let employees = [
// { name: "Raj", dept: "IT" },
// { name: "Priya", dept: "HR" },
// { name: "Amit", dept: "IT" },
// { name: "Sara", dept: "Finance" }
// ];

let employees = [
{ name: "Raj", dept: "IT" },
{ name: "Priya", dept: "HR" },
{ name: "Amit", dept: "IT" },
{ name: "Sara", dept: "Finance" }
];
function groupByDept(employees) {
  return employees.reduce((result, emp) => {
    // if dept not exists, create array
    if (!result[emp.dept]) {
      result[emp.dept] = [];
    }
    // push employee name
    result[emp.dept].push(emp.name);
    return result;
  }, {});
}

console.log(groupByDept(employees));

// // Que .4 Find Duplicate Emails
// Input:
// let emails = ["a@gmail.com", "b@gmail.com", "a@gmail.com", "c@gmail.com"];
// Output:
// ["a@gmail.com"]
// 4. Write code to return duplicate emails.

let emails = ["a@gmail.com", "b@gmail.com", "a@gmail.com", "c@gmail.com"];

let emailCounts = emails.reduce((acc, email) => {
  acc[email] = (acc[email] || 0) + 1;
  return acc;
}, {});
let duplicates = Object.keys(emailCounts).filter(email => emailCounts[email] > 1);
console.log(duplicates);


//Que .5 Sort Products by Price
// Input:
// let products = [
// { name: "Laptop", price: 50000 },
// { name: "Mouse", price: 500 },
// { name: "Keyboard", price: 1500 }
// ];
// 5. Output: Sorted array by price (ascending).


let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 }
];

products.sort((a, b) => a.price - b.price);

console.log(products);


///Que .1 Attendance Tracker
// Input:
// let attendance = [
// { name: "Ravi", present: true },
// { name: "Neha", present: false },
// { name: "Kiran", present: true }
// ];
// 6. Write a function to return only the list of present students


let attendance = [
{ name: "Ravi", present: true },
{ name: "Neha", present: false },
{ name: "Kiran", present: true }
];

let presentStudents = attendance.filter(student => student.present);
let present =presentStudents.map(student => student.name);
console.log(present); 

 

//Que.7 Flatten Nested Arrays
// Input:
// let arr = [1, [2, 3], [4, [5, 6]]];
// 7. Write a function to flatten the array 


let arr = [1, [2, 3], [4, [5, 6]]];
let flattened = arr.flat(Infinity);
console.log(flattened); 


// Que8. Count Occurrences
// Count how many times each element occurs in an array.
// Input: ["apple", "banana", "apple", "orange"]
// Output: { apple: 2, banana: 1, orange: 1 }

// method 1
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
let counts = {};    
for (let fruit of fruits) {
  if (counts[fruit]) {
    counts[fruit]++;
  } else {
    counts[fruit] = 1;
  }
}
console.log(counts);
// method 2
let fruits1 = ["apple", "banana", "apple", "orange", "banana", "apple"];
let counts1 = fruits1.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(counts1);


// Que .9Find Employee by ID
// Input:
// let employees = [
// { id: 101, name: "Rahul" },
// { id: 102, name: "Sneha" },
// { id: 103, name: "Aman" }
// ];
// 9. Write a function that takes id = 102 and returns "Sneha"

let employees1 = [
{ id: 101, name: "Rahul" },
{ id: 102, name: "Sneha" },
{ id: 103, name: "Aman" }
];

function findEmployeeName(employees, id) {
  let emp = employees.filter(e => e.id === id);
  return emp.length > 0 ? emp[0].name : "Employee Not Found";
}

console.log(findEmployeeName(employees1, 102))


// Que .10. Merge Two Arrays of Objects (Remove Duplicates by ID)
// Input:
// let arr1 = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
// let arr2 = [{ id: 2, name: "B" }, { id: 3, name: "C" }];



let arr1 = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
let arr2 = [{ id: 2, name: "B" }, { id: 3, name: "C" }];
function mergeArrays(arr1, arr2) {
  let merged = [...arr1, ...arr2];
  return merged.filter((item, index, self) =>
    index === self.findIndex(obj => obj.id === item.id)
  );
}

console.log(mergeArrays(arr1, arr2));











// let students = [
// { name: "Amit", marks: 85 },
// { name: "Sneha", marks: 92 },
// { name: "Rohit", marks: 76 }
// ];
// let topStudent = students.reduce((a, b) => (a.marks >b.marks) ? a : b);
// console.log(topStudent.name +  "="  +topStudent.marks);

// let products = [
// { name: "Laptop", price: 50000 },
// { name: "Mouse", price: 500 },
// { name: "Keyboard", price: 1500 }
// ];
// let sortedProducts = products.sort((a, b) => a.price - b.price);
// console.log(sortedProducts);



// let arr1 = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
// let arr2 = [{ id: 2, name: "B" }, { id: 3, name: "C" }];
// let merged=[...new Set([...arr1,...arr2])];
// let unique=[...new Set (... merged)];
// // let merged = arr1.concat(arr2);
// console.log(unique);

// let arr1 = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
// let arr2 = [{ id: 2, name: "B" }, { id: 3, name: "C" }];

// let merged = [...arr1];
// for (let obj of arr2) {     
//     if (!merged.some(o => o.id === obj.id)) {
//         merged.push(obj);
//     }
//     }   
// console.log(merged);

// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
// let counts = {};

// for (let fruit of fruits) {
//   if (counts[fruit]) {
//     counts[fruit]++;
//   } else {
//     counts[fruit] = 1;
//   }
// }
// console.log(counts);

// let fruits = ["apple", "banana", "apple", "orange", "banana","apple"];
// let counts = fruits.reduce((acc, fruit) => {     
//   acc[fruit] = (acc[fruit] || 0) + 1;
//   return acc;
// }, {});

// console.log(counts);

// let emails = ["a@gmail.com", "b@gmail.com", "a@gmail.com", "c@gmail.com"];

// let emailCounts = emails.reduce((acc, email) => {
//   acc[email] = (acc[email] || 0) + 1;
//   return acc;
// }, {});
// let duplicates = Object.keys(emailCounts).filter(email => emailCounts[email] > 1);
// console.log(duplicates);


// let arr = [1, [2, 3], [4, [5, 6]]];
// let flattened = arr.flat(Infinity);
// console.log(flattened); 

// let employees = [
// { name: "Raj", dept: "IT" },
// { name: "Priya", dept: "HR" },
// { name: "Amit", dept: "IT" },
// { name: "Sara", dept: "Finance" }
// ];



// let grouped = employees.reduce((acc, emp) => {
//   if (!acc[emp.dept]) {
//     acc[emp.dept] = [];
//   }
//   acc[emp.dept].push(emp.name);
//   return acc;
// },{} );
// console.log(grouped);



// let attendance = [
// { name: "Ravi", present: true },
// { name: "Neha", present: false },
// { name: "Kiran", present: true }
// ];

// let presentStudents = attendance.filter(student => student.present);
// // let present =presentStudents.map(student => student.name);
// console.log(presentStudents);   

// let students = [
// { name: "Amit", marks: 85 },
// { name: "Sneha", marks: 92 },
// { name: "Rohit", marks: 76 }
// ];
// let topStudent = students.reduce((a, b) => {
//     if (a.marks > b.marks) {
//         return a;
//     } else {
//         return b;
//     }
// });     
// console.log(topStudent.name +  "="  +topStudent.marks);

// let cart = [
// { item: "Shirt", price: 500, qty: 2 },
// { item: "Jeans", price: 1200, qty: 1 },
// { item: "Shoes", price: 2000, qty: 1 }
// ];



// let arr1 = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
// let arr2 = [{ id: 2, name: "B" }, { id: 3, name: "C" }];
// let merged=[...new Set([...arr1,...arr2])];
// let unique=[...new Set (... merged)];
// // let merged = arr1.concat(arr2);
// console.log(unique);


// function isPalindrome(num) {
//     let str = num.toString();        
//     let reversedStr = str.split('').reverse().join('');
//     return str === reversedStr;

// }
// console.log(isPalindrome(121)); // true
// console.log(isPalindrome(123)); // false
// console.log(isPalindrome(12321)); // true
// console.log(isPalindrome(12345)); // false
