//Que 1. Flatten a Nested Array
let a= [1, [2, [3, 4], 5], 6]
let flattened = a.flat(Infinity);
console.log(flattened); 

//Que 2. Merge Two Arrays of Objects by ID
// const arr1 = [{ id:1, name:'A' }, { id:2, name:'B' }];
// const arr2 = [{ id:2, age:25 }, { id:1, age:22 }];

const arr1 = [{ id:1, name:'A' }, { id:2, name:'B' }];
const arr2 = [{ id:2, age:25 }, { id:1, age:22 }];

const merged = arr1.map(obj1 => {
  const obj2 = arr2.find(o => o.id === obj1.id);
  return { ...obj1, ...obj2 };
});

console.log(merged);


// Que 3.. Find Maximum Value in an Array of Objects
// const products = [
// { name:'Pen', price:10 },
// { name:'Book', price:50 },
// { name:'Bag', price:70 }
// ];

const products = [
{ name:'Pen', price:10 },
{ name:'Book', price:50 },
{ name:'Bag', price:70 }
];

// const maxPrice = products.reduce((max, item) => 
//   item.price > max ? item.price : max, products[0].price);

// console.log(maxPrice); 

const maxProduct = products.reduce((max, item) => 
  item.price > max.price ? item : max, products[0]);

console.log(  "price =", maxProduct.name, maxProduct.price ); 


// Que 4. Remove Duplicates from Array of Objects by Key
// const users = [
// { id: 1, name: 'John' },
// { id: 2, name: 'Jane' },
// { id: 1, name: 'John' }
// ];


const users = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
  { id: 1, name: 'John' }
];

const unique = [...new Map(users.map(user => [user.id, user])).values()];

console.log(unique);

//Que 5. Group Objects by Property
// const data = [
// { name: 'Alice', dept: 'HR' },
// { name: 'Bob', dept: 'IT' },
// { name: 'Charlie', dept: 'HR' }
// ];

const data = [
  { name: 'Alice', dept: 'HR' },
  { name: 'Bob', dept: 'IT' },
  { name: 'Charlie', dept: 'HR' }
];

const grouped = data.reduce((acc, item) => {
  // if department not yet created, initialize as empty array
  if (!acc[item.dept]) {
    acc[item.dept] = [];
  }
  // push item into that department
  acc[item.dept].push(item);
  return acc;
}, {});

console.log(grouped);
