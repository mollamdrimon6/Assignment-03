/** problem-03 */
// Input: total number of days Rahima needs to follow the medicine routine
let lastDay = 11;

// Loop through each day from 1 to lastDay
for (let day = 1; day <= lastDay; day++) {
    if (day % 3 === 0) {
        console.log(day + " - medicine");
    } else {
        console.log(day + " - rest");
    }
}
