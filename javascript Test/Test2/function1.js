
// Q4. Remove Duplicates (without using Set).
function removeDuplicates(arr) {
  let unique = [];
  for (let item of arr) {
    if (!unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 3, 5]));
// [1, 2, 3, 4, 5]