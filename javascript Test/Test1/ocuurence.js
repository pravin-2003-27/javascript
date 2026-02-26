// Q3. Occurrence Counter (10 marks):
//  Write a program to count the number of occurrences of each element in an array.

function countOccurrences(arr) {
  let occurrences = {};

  for (let i = 0; i < arr.length; i++) {
    let element = arr[i];
    if (occurrences[element]) {
      occurrences[element] += 1;
    } else {
      occurrences[element] = 1;
    }
  }

  return occurrences;
}


console.log(countOccurrences([1, 2, 2, 3, 1, 4, 2, 3]));

