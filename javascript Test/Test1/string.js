// C2. String Reversal without Built-in Functions (10 marks):
//  White a function to reverse a string without using reverse() method.

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}


console.log(reverseString("pravin")); 
