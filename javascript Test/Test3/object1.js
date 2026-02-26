// Q6: Find student with highest marks
let students = [
  { name: "Amit", marks: 85 },
  { name: "Sneha", marks: 92 },
  { name: "Raj", marks: 76 }
];

let topper = students[0];

for (let i = 1; i < students.length; i++) {
  if (students[i].marks > topper.marks) {
    topper = students[i];
  }
}

console.log("Highest marks scored by:", topper.name);


// Output:Highest marks scored by: Sneha

