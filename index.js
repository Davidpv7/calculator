let num1 = 0;
let num2 = 0;
let operator = 0;

function add(a,b){
    return a + b;
}

function subtract(a,b){
    return a - b;
}

function multiply(a,b){
    return a * b;
}

function divide(a,b){
    return a / b;
}

function operate(num1, num2, operator) {
    if(operator === '+'){
        return add(num1, num2)
    } else if(operator === '-'){
        return subtract(num1, num2)
    } else if(operator === '*'){
        return multiply(num1, num2)
    } else if(operator === "/"){
        if (num2 === 0) return "Error: divide by Zero";
        return divide(num1, num2)
    }
}