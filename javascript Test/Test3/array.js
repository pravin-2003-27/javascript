
// Q1. Find the largest number in the array
let numbers = [3, 9, 2, 7, 5];

let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest number:", largest); 
//2
let a=[3, 9, 2, 7, 5];
large=a.sort((a,b)=>b-a)
large1=large[0]
console.log(large1);

// 3
let b=[3, 9, 2, 7, 5];
large=a.reduce((max,current)=>(current>max?current:max),b[0])
console.log(large);


// Output: Largest number: 9

