// Q2. Count the number of times each element appears in the array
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
// Output: { apple: 3, banana: 2, orange: 1 }

