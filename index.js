
let sub1 = Number(prompt("Enter marks for Subject 1:"));
let sub2 = Number(prompt("Enter marks for Subject 2:"));
let sub3 = Number(prompt("Enter marks for Subject 3:"));
let sub4 = Number(prompt("Enter marks for Subject 4:"));
let sub5 = Number(prompt("Enter marks for Subject 5:"));

let total = sub1 + sub2 + sub3 + sub4 + sub5;
let average = total / 5;

let grade;

if (average >= 90) {
    grade = "A+";
}
else if (average >=80 && average <= 89) {
    grade = "A";
}
else if (average >= 70 && average <= 79) {
    grade = "B";
}
else if (average >= 60 && average <= 69) {
    grade = "C";
}
else if (average >= 50 && average <= 59) {
    grade = "D";
}
else {
    grade = "F";
}

console.log("Total Marks: " + total);
console.log("Average Marks: " + average.toFixed(2));
console.log("Grade: " + grade);

alert(
    "Total Marks: " + total +
    "\nAverage Marks: " + average.toFixed(2) +
    "\nGrade: " + grade
);
