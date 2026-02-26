// Q1. Hoisting Example
var x = 1; 
function foo() { 
  console.log(x); // This will log 'undefined' due to hoisting
  var x = 2; 
  console.log(x); // This will log 'undefined' and then '2' due to hoisting
} 
foo();

//Q2. Object.freeze Example
let obj = {a: 1};
Object.freeze(obj);
obj.a = 5;
console.log(obj.a);// This will still log '1' because the object is frozen and cannot be modified.

// Q3. Closure Example
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}// This will log '3' three times because 'i' is not block-scoped in the loop.

//Q4. Array Length Example
let arr = [10, 20, 30];
delete arr[1];
console.log(arr.length);
console.log(arr);// This will log '3' for length and [10, <1 empty item>, 30] for the array.

//
let a = [1, 2, 3];
let b = a;
b.push(4);
console.log(a, b);// This will log '[1, 2, 3, 4] [1, 2, 3, 4]' because 'b' is a reference to the same array as 'a'.
