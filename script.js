const myInput = document.getElementById("myInput");
const b1Celsius = document.getElementById("b1Celsius");
const b1Fahrenheit = document.getElementById("b1Fahrenheit");
const b1Kelvin = document.getElementById("b1Kelvin");
const b2Celsius = document.getElementById("b2Celsius");
const b2Fahrenheit = document.getElementById("b2Fahrenheit");
const b2Kelvin = document.getElementById("b2Kelvin");
const mySubmit = document.getElementById("mySubmit");
const myResult = document.getElementById("myResult");

function tempConversion() {
  let num = Number(myInput.value);
  let temp;
  if (b1Celsius.checked) {
    if (b2Celsius.checked) {
      myResult.textContent = `${num} °C`;
    } else if (b2Fahrenheit.checked) {
      temp = num * (9 / 5) + 32;
      myResult.textContent = `${temp} °F`;
    } else if (b2Kelvin.checked) {
      temp = num + 273.15;
      myResult.textContent = `${temp} K`;
    }
  } else if (b1Fahrenheit.checked) {
    if (b2Celsius.checked) {
      temp = ((num - 32) * 5) / 9;
      myResult.textContent = `${temp} °C`;
    } else if (b2Fahrenheit.checked) {
      myResult.textContent = `${num} °F`;
    } else if (b2Kelvin.checked) {
      temp = ((num - 32) * 5) / 9 + 273.15;
      myResult.textContent = `${temp} K`;
    }
  } else if (b1Kelvin.checked) {
    if (b2Celsius.checked) {
      temp = num - 273.15;
      myResult.textContent = `${temp} °C`;
    } else if (b2Fahrenheit.checked) {
      temp = num * (9 / 5) + 32 + 273.15;
      myResult.textContent = `${temp} °F`;
    } else if (b2Kelvin.checked) {
      myResult.textContent = `${num} K`;
    }
  } else {
    myResult.textContent = `Please choose a Valid option`;
  }
}

const whInput = document.getElementById("whInput");
const toKg = document.getElementById("toKg");
const toIn = document.getElementById("toIn");
const toCm = document.getElementById("toCm");
const toLbs = document.getElementById("toLbs");
const whSubmit = document.getElementById("whSubmit");
const whDisplay = document.getElementById("whDisplay");

function whConversion() {
  let num = whInput.value;
  let temp;
  if (toCm.checked) {
    feet = num.slice(0, num.indexOf("."));
    inches = num.slice(num.indexOf(".") + 1);
    if (inches < 12) {
      temp = feet * 30.48 + inches * 2.54;
      whDisplay.textContent = `${temp.toFixed(2)} cm`;
    } else if (inches > 12) {
      whDisplay.textContent = `Error! Inches cannot be more than 12`;
    } else if ((inches = 12)) {
      feet = Number(feet) + 1;
      temp = feet * 30.48;
      whDisplay.textContent = `${temp.toFixed(2)} cm`;
    }
  } else if (toIn.checked) {
    num = Number(num);
    temp = num / 2.54;
    whDisplay.textContent = `${Math.floor(temp / 12)} Feet & ${(
      temp % 12
    ).toFixed(2)} Inches`;
  } else if (toKg.checked) {
    num = Number(num);
    temp = num * 0.45359237;
    whDisplay.textContent = `${temp.toFixed(2)} Kg`;
  } else if (toLbs.checked) {
    num = Number(num);
    temp = num * 2.20462;
    whDisplay.textContent = `${temp.toFixed(2)} Lbs`;
  } else {
    whDisplay.textContent = `Please choose a Valid option`;
  }
}
