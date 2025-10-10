const resultDisplay = document.querySelector("#display-result");
const operatorButtons = document.querySelectorAll(".operator");
const numButtons = document.querySelectorAll(".num");
const clearButton = document.querySelector("#clearButton");
const equals = document.querySelector("#equalButton")


// Fundamental Operations
function add(a, b) {
    return a + b;
};

function subtract(a, b) {
    return a - b;
};

function multiply(a, b) {
    return a * b;
};

function divide(a, b) {
    if (b === 0) return "Error";
    return a / b;
};

// Assign Functions to Operators
const operations = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
};

let a = null;
let b = null;
let operator = "*";
let currentInput = "";
let lastActionWasEquals = false;
let currentTotal = 0;

// Compute the Operation
function operate(a, b, operator) {
    return operations[operator](a, b);
};

function clearVars() {
    a = null;
    b = null;
    operator = null;
    currentInput = "";
}

function getAndDisplayResults() {
    if (currentInput !== "") b = Number(currentInput);
    if (a !== null && b !== null && operator) {
        result = operate(a, b, operator)
        resultDisplay.textContent = result;
        currentTotal = result;
        clearVars();
        lastActionWasEquals = true;
    }
}

operatorButtons.forEach( btn => {
    btn.addEventListener("click", () => {
        if (operator) {
            getAndDisplayResults(a, b, operator);
        };
        operator = btn.textContent;
        resultDisplay.textContent = operator;
        if (lastActionWasEquals) {
            a = currentTotal;
        } else if (a === null) {
            a = Number(currentInput);
        } else {
            b = Number(currentInput);
        };
        currentInput = "";
    });
});

numButtons.forEach( btn => {
    btn.addEventListener("click", () => {
        if (lastActionWasEquals){
            currentTotal = null;
        }
        lastActionWasEquals = false;
        currentInput += btn.textContent;
        resultDisplay.textContent = currentInput;
    });
});

equals.addEventListener("click", getAndDisplayResults);

clearButton.addEventListener("click", () => {
    resultDisplay.textContent= 0;
    clearVars();
    currentTotal = 0;
});