
// Q3. Count number of vowels in a string.
function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let ch of str) {
    if (vowels.includes(ch)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("Hello World")); // 3
