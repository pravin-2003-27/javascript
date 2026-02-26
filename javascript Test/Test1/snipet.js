// 1
let a = 10;
let b = '10';
console.log(a == b);   // true (loose equality → type coercion)
console.log(a === b);  // false (strict equality → no coercion)
//2
var x = 5;
function test() {
  console.log(x);
  var x = 10;
}
test();
// Output: undefined (due to hoisting of variable x inside the function)
// 3
let arr = [1, 2, 3];
arr.length = 5;
console.log(arr);      // [1, 2, 3, empty × 2]
console.log(arr[3]);   // undefined
// 4
let obj1 = { name: 'John' };
let obj2 = obj1;
obj2.name = 'David';
console.log(obj1.name);
// Output: 'David' (objects are reference types, so obj1 and obj2 point to the same object in memory)
// 5
let nums = [1, 2, 3, 4];
let result = nums
  .map(n => n * 2)      // [2, 4, 6, 8]
  .filter(n => n > 4);  // [6, 8]
console.log(result);

// Output: [6, 8] (map and filter methods are chained)
