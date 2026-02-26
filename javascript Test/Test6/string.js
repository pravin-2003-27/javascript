// Que1. String Method – Reverse a String
// Write a function to reverse a string without using the built-in reverse() method.
// Input: "hello" → Output: "olleh"

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// Example
console.log(reverseString("hello")); // Output: "olleh"


// Que2. String Method – Count Vowels
// Write a function that counts the number of vowels (a, e, i, o, u) in a given string.
// Input: "CodeFirst Academy" → Output: 6


function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// Example
console.log(countVowels("CodeFirst Academy")); // Output: 6


// Que3. String Method – Word Capitalization
// Convert the first letter of each word in a sentence to uppercase.
// Input: "javascript is fun" → Output: "Javascript Is Fun"

function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  let result = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
  return result.join(" ");
}

// Example
console.log(capitalizeWords("javascript is fun")); 
// Output: "Javascript Is Fun"


//Que 4. localStorage – Save User Info
// Write code to store a user’s name and email in localStorage, and then retrieve and print it

// // Save data
// localStorage.setItem("name", "John Doe");
// localStorage.setItem("email", "john@example.com");

// // Retrieve and print
// let userName = localStorage.getItem("name");
// let userEmail = localStorage.getItem("email");

// console.log("Name:", userName);
// console.log("Email:", userEmail);


//Que 5. sessionStorage – Cart Example
// Create a function that stores a list of product names (["Laptop", "Mouse", "Keyboard"])
// into sessionStorage and retrieves it.

// function saveCart() {
//   let cartItems = ["Laptop", "Mouse", "Keyboard"];
//   sessionStorage.setItem("cart", JSON.stringify(cartItems));
// }

// // Retrieve cart
// function getCart() {
//   let cart = JSON.parse(sessionStorage.getItem("cart"));
//   console.log("Cart Items:", cart);
// }

// // Example
// saveCart();
// getCart();
// // Output: Cart Items: ["Laptop", "Mouse", "Keyboard"]


// Que6. Loops – Sum of Numbers
// Write a program using a for loop to calculate the sum of numbers from 1 to 50.
// Output: 1275

let sum = 0;
for (let i = 1; i <= 50; i++) {
  sum += i;
}

console.log("Sum:", sum); 
// Output: 1275


// Que7. Loops – Multiplication Table
// Write a program to print the multiplication table of 7 using a while loop.


let num = 7;
let i = 1;

while (i <= 10) {
  console.log(`${num} x ${i} = ${num * i}`);
  i++;
}



// Que8. Data Types – Type Checker
// Write a function that takes a variable as input and returns its data type.
// Example:
// Input: 42 → Output: "number"
// Input: "CodeFirst" → Output: "string"

function checkType(value) {
  return typeof value;
}

// Examples
console.log(checkType(42));        // Output: "number"
console.log(checkType("CodeFirst")); // Output: "string"
console.log(checkType(true));      // Output: "boolean"



// Que9. String & Loops – Palindrome Check
// Write a program to check if a string is a palindrome (same forward and backward).
// Input: "madam" → Output: "Palindrome"

function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  if (str === reversed) {
    return "Palindrome";
  } else {
    return "Not Palindrome";
  }
}

// Example
console.log(isPalindrome("madam")); // Output: "Palindrome"
console.log(isPalindrome("hello")); // Output: "Not Palindrome"



//Que10. Storage + String – Login Simulation
// Create a simple login simulation:
// ● Store username and password in localStorage.
// ● Ask user to enter username & password (variables).
// ● If they match → print "Login Successful", else "Login Failed".

