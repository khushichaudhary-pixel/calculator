const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');

let currentInput = '0';
let previousInput = '';
let activeOperator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    currentDisplay.innerText = formatNumber(currentInput);
    if (activeOperator != null) {
        previousDisplay.innerText = `${formatNumber(previousInput)} ${activeOperator}`;
    } else {
        previousDisplay.innerText = '';
    }
}

function formatNumber(number) {
    if (number === 'Error' || number === 'NaN') return number;
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[1] ? stringNumber.split('.')[0] : stringNumber);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    
    if (isNaN(integerDigits)) {
        integerDisplay = '';
    } else {
        integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
    }
    
    if (decimalDigits != null) {
        return `${integerDisplay}.${decimalDigits}`;
    } else {
        return integerDisplay || '0';
    }
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput = currentInput.toString() + number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (currentInput === 'Error') return;
    if (activeOperator !== null) compute();
    previousInput = currentInput;
    activeOperator = operator;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    activeOperator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldResetDisplay || currentInput === 'Error') return;
    currentInput = currentInput.toString().slice(0, -1);
    if (currentInput === '') currentInput = '0';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (activeOperator) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            if (current === 0) {
                computation = 'Error';
            } else {
                computation = prev / current;
            }
            break;
        default:
            return;
    }

    currentInput = computation.toString();
    activeOperator = null;
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay();
}