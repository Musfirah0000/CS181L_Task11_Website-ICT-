console.log("JavaScript is connected");

// Feature 1: text-changing button
let paragraph = document.getElementById("status");
let button = document.getElementById("changeButton");

button.addEventListener("click", function () {
    paragraph.textContent = "Button clicked successfully";
});

// Function to check pass or fail
function checkResult(marks) {
    if (marks >= 50) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

// Feature 2: marks calculator
const firstMarks = document.getElementById("firstMarks");
const secondMarks = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const total = document.getElementById("total");
const result = document.getElementById("result");

addButton.addEventListener("click", function () {
    const num1 = Number(firstMarks.value);
    const num2 = Number(secondMarks.value);

    const sum = num1 + num2;

    total.textContent = "Total Marks: " + sum;
    result.textContent = "Result: " + checkResult(sum / 2);
});
