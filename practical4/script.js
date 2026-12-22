/*
 * JavaScript for Practical 4 - Unit 4: JavaScript Fundamentals
 * - Separate functions for addition, subtraction, multiplication, and division
 * - Conditional checks for invalid input and division by zero
 * - Event handling via addEventListener()
 * - Result display using DOM methods
 */

// DOM Element References
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultPanel = document.getElementById("result-panel");
const expressionDisplay = document.getElementById("expression-display");
const resultDisplay = document.getElementById("result-display");

const addButton = document.getElementById("btn-add");
const subtractButton = document.getElementById("btn-subtract");
const multiplyButton = document.getElementById("btn-multiply");
const divideButton = document.getElementById("btn-divide");
const clearButton = document.getElementById("btn-clear");

// Separate calculation functions
function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  if (b === 0) {
    return null; // Division by zero is not allowed
  }
  return a / b;
}

// Helper: Read and validate both input fields
function getValidatedInputs() {
  const rawFirst = num1Input.value.trim();
  const rawSecond = num2Input.value.trim();

  if (rawFirst === "" || rawSecond === "") {
    return { valid: false, message: "Please enter both numbers." };
  }

  const first = Number(rawFirst);
  const second = Number(rawSecond);

  if (Number.isNaN(first) || Number.isNaN(second)) {
    return { valid: false, message: "Invalid input. Enter valid numbers." };
  }

  return { valid: true, first: first, second: second };
}

// Helper: Format numeric output cleanly
function formatNumber(value) {
  return Number.isInteger(value) ? String(value) : Number(value.toFixed(6)).toString();
}

// Helper: Update DOM with either a calculation result or an error message
function showResult(expressionText, outputText, isError) {
  expressionDisplay.textContent = expressionText;
  resultDisplay.textContent = outputText;

  resultPanel.classList.remove("is-error", "is-success");
  if (isError) {
    resultPanel.classList.add("is-error");
  } else {
    resultPanel.classList.add("is-success");
  }
}

// Attach button click handlers using addEventListener()
addButton.addEventListener("click", function () {
  const input = getValidatedInputs();
  if (!input.valid) {
    showResult("Input Error", input.message, true);
    return;
  }
  const result = addNumbers(input.first, input.second);
  showResult(input.first + " + " + input.second + " =", formatNumber(result), false);
});

subtractButton.addEventListener("click", function () {
  const input = getValidatedInputs();
  if (!input.valid) {
    showResult("Input Error", input.message, true);
    return;
  }
  const result = subtractNumbers(input.first, input.second);
  showResult(input.first + " - " + input.second + " =", formatNumber(result), false);
});

multiplyButton.addEventListener("click", function () {
  const input = getValidatedInputs();
  if (!input.valid) {
    showResult("Input Error", input.message, true);
    return;
  }
  const result = multiplyNumbers(input.first, input.second);
  showResult(input.first + " × " + input.second + " =", formatNumber(result), false);
});

divideButton.addEventListener("click", function () {
  const input = getValidatedInputs();
  if (!input.valid) {
    showResult("Input Error", input.message, true);
    return;
  }

  // Conditional statement to prevent division by zero
  if (input.second === 0) {
    showResult(input.first + " ÷ 0", "Error: Cannot divide by zero", true);
    return;
  }

  const result = divideNumbers(input.first, input.second);
  showResult(input.first + " ÷ " + input.second + " =", formatNumber(result), false);
});

clearButton.addEventListener("click", function () {
  num1Input.value = "";
  num2Input.value = "";
  expressionDisplay.textContent = "—";
  resultDisplay.textContent = "Waiting for input";
  resultPanel.classList.remove("is-error", "is-success");
  num1Input.focus();
});
