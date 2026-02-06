// 2- Define javascript function that takes only 2 arguments operator and any 
// numbers of integers (using Rest operator) then display the result of operation on 
// console on one line  (using substitution $ with backticks ` ) as follow
// “result of sum operation for 3,1,6,3 is 13” 

function calculate(operator, ...numbers) {
    let result;
    switch (operator) {
        case "+":
            result = numbers.reduce((p, c) => p + c);
            break;
        case "-":
            result = numbers.reduce((p, c) => p - c);
            break;
        case "*":
            result = numbers.reduce((p, c) => p * c);
            break;
        case "/":
            if (numbers.includes(0)) {
                console.log("Cannot divide by zero");
                return;
            }
            result = numbers.reduce((p, c) => p / c);
            break;
        default:
            console.log("Invalid operator");
            return;
    }
    console.log(
        `Result of ${operator} operation for ${numbers.join(",")} is ${result}`,
    );
    document.write(
        `Result of ${operator} operation for ${numbers.join(",")} is ${result}`,
    );
}
let operator;
let numbersInput;
let numbers;

do {
    operator = prompt("Enter operator [ + , - , * , / ]:");
} while (!["+", "-", "*", "/"].includes(operator));

do {
    numbersInput = prompt("Enter numbers separated by commas:");
    numbers = numbersInput.split(",").map(Number);
} while (numbers.some(isNaN));

calculate(operator, ...numbers);