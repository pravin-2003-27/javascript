// // Q4.write a program merge two array  
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// // Method 1: Using concat
// let merged1 = arr1.concat(arr2);
// console.log("Merged (concat):", merged1);

// // Method 2: Using spread operator
// let merged2 = [...arr1, ...arr2];
// console.log("Merged (spread):", merged2);


let mixedArray = ['a', 1, 'b', 2, 'c', 3, 'd', 4];

// Filter letters
let letters = mixedArray.filter(item => typeof item === 'string');

// Filter numbers
let numbers = mixedArray.filter(item => typeof item === 'number');

console.log('Letters:', letters); // ['a', 'b', 'c', 'd']
console.log('Numbers:', numbers); // [1, 2, 3, 4]
