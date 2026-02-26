// Step 1: Store username & password in localStorage
localStorage.setItem("username", "admin");
localStorage.setItem("password", "1234");

// Step 2: Simulated user input
let inputUsername = "admin";   // Try changing this to test
let inputPassword = "1234";    // Try changing this to test

// Step 3: Retrieve stored credentials
let storedUsername = localStorage.getItem("username");
let storedPassword = localStorage.getItem("password");

// Step 4: Compare and display result
if (inputUsername === storedUsername && inputPassword === storedPassword) {
  console.log("Login Successful");
} else {
  console.log("Login Failed");
}
