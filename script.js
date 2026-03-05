const display = document.querySelector("#display");
const container = document.querySelector("#button-container");

// Variables - Calculator Memory

let current = '0' // What screen shows now
let operator = null // What math
let previous = null // First number

//updateDisplay() - Screen updater
function updateDisplay() {
    display.textContent = current; // screen = the current number
}

// calculate() - The math brain part
function calculate() {
    const prev = parseFloat(previous);
    const curr = parseFloat(current);

    switch (operator) {
        case '+': return prev + curr;
        case '-': return prev - curr;
        case 'X': return prev * curr;
        case '÷': return current === 0 ? 'Error' : prev / curr // Error if divide by 0
    }
}

// Main Event - the button clicks

container.addEventListener('click', (e) => {
    if (!e.target.matches('.button')) return; // Ignore non-buttons

    const input = e.target.textContent;

    // Numbers - build current
    if (e.target.classList.contains('.number')) {
        current = current === '0' || current === 'Error' ? input : current + input; // If screen is '0 or Error' replace it with new digit, otherwise att number to teh end
    }

    // Operators - save first and wait
    else if (e.target.classList.contains('operand')) {
        previous = current;
        operator = input;
        current = '0';
    }

    // Equals - do the maths
    else if (input === '=') {
        current = String(calculate());
        operator = null;
        previous = null;
    }

    // AC - resets everything
    else if (input === 'AC') {
        current = '0';
        operator = null;
        previous = null;
    }

    updateDisplay();
});