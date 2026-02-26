// //  que 1 array manipulation write a function that take an array of number and return a new arrey with only
// //  even number sorted in ascending order
// function getEvenSorted(arr) {
//     return arr
//         .filter(num => num % 2 === 0)   // keep only even numbers
//         .sort((a, b) => a - b);         // sort ascending
// }

// // Example usage:
// console.log(getEvenSorted([5, 2, 8, 1, 3, 10, 7, 4])); 
let a = [1, 2, 3];  
let b = a;  a= a.concat(4);  
console.log(b.length);