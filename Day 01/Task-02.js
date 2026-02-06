// 2- Define javascript function that takes only 2 arguments operator and any 
// numbers of integers (using Rest operator) then display the result of operation on 
// console on one line  (using substitution $ with bactecks ` ) as follow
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
}

calculate("+", 10, 20, 30);
calculate("-", 100, 20, 30);
calculate("*", 2, 3, 4);
calculate("/", 100, 2, 5);
calculate("/", 100, 0, 5);