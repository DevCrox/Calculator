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

// Compute the Operation
function operate(a, b, operator) {
    console.log(operations[operator](a, b))
}

let a = 2;
let b = 2;
let operator = "/";


operate(a, b , operator);