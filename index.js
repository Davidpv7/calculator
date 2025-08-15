let num1 = "";
let num2 = "";
let operator = null;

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
        if (num2 === 0) return "Error";
        return divide(num1, num2)
    }
};

let display = document.querySelector('#display-container')
let digits = document.querySelectorAll('.digit');
let operators = document.querySelectorAll('.operator');
let equal = document.querySelector('.equal');
let clear = document.querySelector('.clear');
let decimal = document.querySelector('.decimal');
let del = document.querySelector('.del');


digits.forEach(button => {
    button.addEventListener('click', () => {
        if(operator === null){
            num1 += button.textContent;
            display.textContent = num1;
        } else{
            num2 += button.textContent;
            display.textContent = num2;
        }
    });
});

operators.forEach(button => {
    button.addEventListener('click', () => {
        if(num1 !== '' && num2 !== ''){
            let result = operate(Number(num1), Number(num2), operator);
            num1 = result.toString();
            num2 = '';
            display.textContent = num1;
        }
        operator = button.textContent;
        console.log(`Operator selected: ${operator}`);
    });
});

equal.addEventListener('click', () => {
    console.log("num1:", num1);
    console.log("num2:", num2);
    console.log("operator:", operator);

    let result = operate(Number(num1), Number(num2), operator);
    console.log("result:", result);

    display.textContent = result;

    num1 = result.toString();
    num2 = '';
    operator = null;
});

clear.addEventListener('click', () => {
    num1 = '';
    num2 = '';
    operator = null;
    display.textContent = 0;
});



decimal.addEventListener('click', () => {
    if (operator === null){
        if(!num1.includes('.')){
            num1 += '.';
            display.textContent = num1;
        }
    } else {
        if (!num2.includes('.')) {
            num2 += '.';
            display.textContent = num2;
        }
    }
});

del.addEventListener('click', () => {
    if(operator === null) {
        num1 = num1.slice(0, -1);
        display.textContent = num1 || '0';
    } else {
        num2 = num2.slice(0, -1);
        display.textContent = num2 || '0';
    }
});

document.addEventListener('keydown', (e) => {
    let key = e.key;

    if (!isNaN(key)) {
        if (operator === null) {
            num1 += key;
            display.textContent = num1;
        } else {
            num2 += key;
            display.textContent = num2;
        }
    }

    if (key === ".") {
        if (operator === null && !num1.includes('.')){
            num1 += '.';
            display.textContent = num1;
        } else if (operator !== null && !num2.includes('.')) {
            num2 += '.';
            display.textContent = num2;
        }
    }

    if(['+', '-', '*', '/'].includes(key)){
        operator = key;
    }

    if (key === 'Enter' || key === '=') {
        let result = operate(Number(num1), Number(num2), operator);
        display.textContent = result;
        num1 = result.toString();
        num2 = '';
        operator = null;
    }

    if(key.toLowerCase() === 'c' || key === 'Escape'){
        num1 = '';
        num2 = '';
        operator = null;
        display.textContent = '0';
    }

    if(key === 'Backspace'){
        if(operator === null){
            num1 = num1.slice(0, -1);
            display.textContent = num1 || "0"
        } else {
            num2 = num2.slice(0, -1);
            display.textContent = num2 || "0"
        }
    }
})
