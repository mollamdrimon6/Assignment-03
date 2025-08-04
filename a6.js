/** Problem 06 : Current Salary (Challenge Problem) */

var startingSalary = 45000;
var experience = 30;

// Calculate current salary with 5% increase per year
var currentSalary = startingSalary;

for (var i = 1; i <= experience; i++) {
    currentSalary += currentSalary * (5/100);
}

// Output with 2 decimal places
console.log(currentSalary.toFixed(2));
