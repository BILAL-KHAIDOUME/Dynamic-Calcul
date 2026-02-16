let display = document.getElementById('display');
let currentInput = '0';
let operator = '';
let previousInput = '0';


function appendToDisplay(value) {
    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
    display.innerText = currentInput;
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '0';
    operator = '';
    display.innerText = currentInput;
}


function deleteLast() {
    currentInput = currentInput.slice(0, -1) || '0';
    display.innerText = currentInput;
}


function setOperator(op) {
    previousInput = currentInput;
    currentInput = '0';
    operator = op;
}


function calculate() {
    let result;
    let a = parseFloat(previousInput);
    let b = parseFloat(currentInput);

    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                result = 'Error';
            } else {
                result = a / b;
            }
            break;
        default:
            result = 'Error';
    }

    currentInput = result.toString();
    display.innerText = currentInput;
    operator = '';
}


function calculateSquareRoot() {
    let result = Math.sqrt(parseFloat(currentInput));
    if (isNaN(result)) {
        display.innerText = 'Error';
        currentInput = '0';
    } else {
        currentInput = result.toString();
        display.innerText = currentInput;
    }
}


function calculateFactorial() {
    let num = parseInt(currentInput);
    if (isNaN(num) || num < 0) {
        display.innerText = 'Error';
        currentInput = '0';
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }
    currentInput = factorial.toString();
    display.innerText = currentInput;
}


function calculatePower() {
    let num = parseFloat(currentInput);
    if (isNaN(num)) {
        display.innerText = 'Error';
        currentInput = '0';
        return;
    }

    currentInput = (num * num).toString(); 
    display.innerText = currentInput;
}
