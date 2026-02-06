// 1- Define an array of numbers (only let is allowed) 

do {
    var arr = prompt("Enter an array of numbers comma separated:").split(",").map(Number);
} while (arr.some(isNaN));

// Sort them ascending then descending (using array sort method and Arrow functions) 
function sortArray(arr = [], sortDirection = "asc") {
    switch (sortDirection) {
        case "asc":
            return arr.sort((a, b) => a - b);
        case "desc":
            return arr.sort((a, b) => b - a);
        default:
            return arr;
    }
}

console.log(sortArray(arr, "asc"));

console.log(sortArray(arr, "desc"));

// Filter numbers larger than 50 (using array filter method and Arrow functions) 

console.log(arr.filter((num) => num > 50));

// Display Max and Min Numbers (using math methods and spread operator) 

console.log(Math.max(...arr));

console.log(Math.min(...arr));