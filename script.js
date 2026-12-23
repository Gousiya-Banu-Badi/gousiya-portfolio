function welcomeMessage() {
  alert("Welcome to Gousiya Banu's personal website!");
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function calculate(operation) {
  const firstValue = document.getElementById("number1").value;
  const secondValue = document.getElementById("number2").value;
  const num1 = parseFloat(firstValue);
  const num2 = parseFloat(secondValue);
  const resultElement = document.getElementById("result");
  let result;

  if (firstValue === "" || Number.isNaN(num1)) {
    resultElement.innerText = "Please enter the first number.";
    return;
  }

  if (operation !== "square" && operation !== "sqrt" &&
      (secondValue === "" || Number.isNaN(num2))) {
    resultElement.innerText = "Please enter the second number too.";
    return;
  }

  switch (operation) {
    case "sum":
      result = num1 + num2;
      break;
    case "difference":
      result = num1 - num2;
      break;
    case "product":
      result = num1 * num2;
      break;
    case "quotient":
      if (num2 === 0) {
        resultElement.innerText = "Cannot divide by zero.";
        return;
      }
      result = num1 / num2;
      break;
    case "remainder":
      if (num2 === 0) {
        resultElement.innerText = "Cannot find remainder with zero.";
        return;
      }
      result = num1 % num2;
      break;
    case "power":
      result = Math.pow(num1, num2);
      break;
    case "square":
      result = num1 * num1;
      break;
    case "sqrt":
      if (num1 < 0) {
        resultElement.innerText = "Enter a non-negative number for square root.";
        return;
      }
      result = Math.sqrt(num1);
      break;
    default:
      resultElement.innerText = "Choose a valid operation.";
      return;
  }

  resultElement.innerText = Number.isFinite(result)
    ? Number(result.toFixed(6)).toString()
    : "Result is too large to display.";
}

function clearCalculator() {
  document.getElementById("number1").value = "";
  document.getElementById("number2").value = "";
  document.getElementById("result").innerText = "Your answer will appear here";
}
