// 1. 
for(i=0;i<5;i++){
    row=" "
    for(j=0;j<i;j++){
        row+="*"
       
        
    }
    console.log(row);
    
}
// 2.Find the largest/smallest number in an array.
let a = [1, 2, 3, 5, 8, 2, 9];
let large = a.sort((a, b) => b - a)[0];
console.log(large); // 9
// smallest
let c=[1, 2, 3, 5, 8, 2, 9]
let L=c.sort((a,b)=>a-b)[0];
console.log(L);

//.3 hoisting 
console.log(z);
var z=10;

//.4 closure
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  }
}
const fn = outer();
console.log(fn()); // 1
console.log(fn()); // 2






