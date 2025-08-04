/**Problem-01(Divide the Asset)*/ 
// Input: total land area
let area = 800;

// Calculate equal share
let rahimShare = area / 2;

// Output: show share with or without decimal
if (rahimShare % 1 === 0) {
    console.log(rahimShare); // whole number
} else {
    console.log(rahimShare.toFixed(1)); // with one decimal place
}