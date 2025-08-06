const display = document.getElementById("display");

function appendValue(val) {
  if (val === 'pi') {
    display.value += Math.PI;
  } else {
    display.value += val;
  }
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expr = display.value
      .replace(/√/g, 'Math.sqrt')
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/log/g, 'Math.log10')
      .replace(/\^/g, '**'); // exponentiation

    display.value = eval(expr);
  } catch {
    display.value = "Error";
  }
}
