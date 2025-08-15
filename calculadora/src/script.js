const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let resetNext = false;
let lastResult = null;

function updateDisplay() {
  display.textContent = currentInput;
}

function clearAll() {
  currentInput = "0";
  lastResult = null;
  resetNext = false;
  updateDisplay();
}

function handleNumber(num) {
  if (resetNext) {
    currentInput = num;
    resetNext = false;
  } else {
    if (currentInput === "0" || currentInput === "Error") {
      currentInput = num;
    } else {
      currentInput += num;
    }
  }
  updateDisplay();
}

function handleOperator(op) {
  if (resetNext) {
    // User Story #14: continuar operación desde el resultado
    currentInput = lastResult ? lastResult : currentInput;
    resetNext = false;
  }

  if (/[\+\*\/]$/.test(currentInput)) {
    // Si el último char es operador distinto a "-", reemplazarlo
    currentInput = currentInput.slice(0, -1) + op;
  } else if (/[\+\*\/-]{2}$/.test(currentInput)) {
    // Si hay 2 operadores seguidos, dejamos solo el último
    currentInput = currentInput.slice(0, -2) + op;
  } else {
    currentInput += op;
  }
  updateDisplay();
}

function handleSubtract() {
  if (resetNext) {
    currentInput = lastResult ? lastResult : currentInput;
    resetNext = false;
  }
  // El signo "-" puede ser negativo o un operador
  currentInput += "-";
  updateDisplay();
}

function handleDecimal() {
  const lastNumber = currentInput.split(/[\+\-\*\/]/).pop();
  if (!lastNumber.includes(".")) {
    currentInput += ".";
  }
  updateDisplay();
}

function calculate() {
  try {
    let result = eval(currentInput);
    // User Story #15: precisión de decimales
    result = parseFloat(result.toFixed(10));
    currentInput = result.toString();
    lastResult = currentInput;
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
  resetNext = true;
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.id;

    if (id === "clear") {
      clearAll();
    } else if (id === "equals") {
      calculate();
    } else if (id === "decimal") {
      handleDecimal();
    } else if (id === "add") {
      handleOperator("+");
    } else if (id === "subtract") {
      handleSubtract();
    } else if (id === "multiply") {
      handleOperator("*");
    } else if (id === "divide") {
      handleOperator("/");
    } else {
      const nums = {
        zero: "0", one: "1", two: "2", three: "3", four: "4",
        five: "5", six: "6", seven: "7", eight: "8", nine: "9"
      };
      handleNumber(nums[id]);
    }
  });
});

updateDisplay();
