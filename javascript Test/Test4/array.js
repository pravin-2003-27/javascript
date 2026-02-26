 // Que1. Reverse an Array
// Write a function to reverse an array without using the built-in reverse() method.
// Example:
// Input: [1, 2, 3, 4] → Output: [4, 3, 2, 1]
function reverseArray(arr) {
    let reversed = [];  
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);  
    }
    return reversed;
}
let arr = [1, 2, 3, 4];
let reversedArr = reverseArray(arr);
console.log(reversedArr); 



// Que2. Find Maximum Number
// Write a program to find the largest number in an array.
// Input: [10, 45, 67, 32] → Output: 67
// method 1
let c=[10,45,67,32]
const largest=c.reduce((max,n)=>(n>max ? n:max) )
console.log(largest);
// method 2
let d=[10,45,67,32]
let max=c[0];
for(let i=1;i<d.length;i++){
    if(c[i]>max){
        max=c[i];
    }
}
console.log(max);


// Que3. Remove Duplicates
// Write a function to remove duplicate elements from an array.
// Input: [1, 2, 2, 3, 4, 4] → Output: [1, 2, 3, 4]

let a=[1,2,2,3,4,4];
let unique = [...new Set(a)];   
console.log(unique);


// Que4. Count Occurrences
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



// 5. Find Second Largest
// Write a function to find the second largest number in an array.
// Input: [20, 34, 12, 56, 40] → Output: 40

let num1=[20, 34, 12, 56, 40];
let num=[20, 34, 12, 56, 40];
num.sort((a,b)=>b-a);       
console.log(num[1]);



// 6. Check Palindrome String
// Write a program to check if a given string is a palindrome.
// Input: "madam" → Output: true
// Input: "hello" → Output: false

// metodod 1
function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');  
    return str === reversed;  
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

// method 2

function isPalindrome1(str) {
    let left = 0;                    
    let right = str.length - 1;     
    while (left < right) {          
        if (str[left] !== str[right]) {
            return false;           
        }
        left++;                     
        right--;                    
    }
    return true;                    
}
console.log(isPalindrome1("madam"));
console.log(isPalindrome1("hello"));


// 7. Sum of Even Numbers
// Write a function to calculate the sum of all even numbers in an array.
// Input: [1, 2, 3, 4, 5, 6] → Output: 12

// method 1
let e=[1,2,3,4,5,6];
const even= e.filter(n=>n%2===0);
const add=even.reduce((sum,n)=>sum+n,0);
console.log(add);

// method 2

let sum=0;
for(let i=0;i<e.length;i++){
    if(e[i]%2===0){
        sum+=e[i];
    }
}
console.log(sum);

// Que8. Flatten Nested Array
// Convert a nested array into a single flat array.
// Input: [1, [2, [3, 4]], 5] → Output: [1, 2, 3, 4, 5]

let nestedArray = [1, [2, [3, 4]], 5];
let flatArray = nestedArray.flat(Infinity);
console.log(flatArray);

//Que9. Sort Array of Objects
// Sort an array of objects by age.
// Input:
// [
// { name: "Amit", age: 25 },
// { name: "Raj", age: 20 },
// { name: "Sam", age: 22 }
// ]
// Output:
// [
// { name: "Raj", age: 20 },
// { name: "Sam", age: 22 },
// { name: "Amit", age: 25 }
// ]

let person=[
{ name: "Amit", age: 25 },
{ name: "Raj", age: 20 },
{ name: "Sam", age: 22 }
]
const sortedage = person.sort((a,b)=>a.age-b.age); //
console.log(sortedage);

// Que 10. Merge Two Arrays Without Duplicates
// Write a program to merge two arrays and remove duplicates.
// Input: [1, 2, 3], [2, 3, 4, 5] → Output: [1, 2, 3, 4, 5]

let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];

let mergedUnique = [...new Set([...arr1, ...arr2])];

console.log(mergedUnique);
 
