// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

if (score >= 91) {
  grade = "A";
}
else if (score >= 71) {
    grade = "B";
}
else if (score >= 51) {
    grade = "C";
}
else {
    grade = "F";
}


const hasPassed = score >= 51 ? "passed" : "not passed";


switch (grade) {
    case "A":
        console.log("Excellent result. A");
        break;
    case "B":
        console.log("Great job. B");
        break;
    case "C":
        console.log("Well done. C");
        break;
    default:
        console.log("Sorry, but you failed. Don't give up, try again.");
}