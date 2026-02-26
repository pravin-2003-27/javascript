 
// Q1. Write a function that takes an array of words and groups them based on their first letter.
let words = ["apple", "ant", "banana", "ball", "cat", "car"];

function groupByFirstLetter(arr) {
  let groups = {};
  for (let word of arr) {
    let first = word[0];
    if (!groups[first]) {
      groups[first] = [];
    }
    groups[first].push(word);
  }
  return groups;
}

console.log(groupByFirstLetter(words));
// { a: [ 'apple', 'ant' ], b: [ 'banana', 'ball' ], c: [ 'cat', 'car' ] }