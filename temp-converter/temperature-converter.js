// Temperature Converter (Celsius <-> Fahrenheit)


let choice = prompt("Type 'C' to convert from Celsius to Fahrenheit, or 'F' for Fahrenheit to Celsius:");


let temp = parseFloat(prompt("Enter the temperature value:"));



function celsiusToFahrenheit(celsius) {
  let fahrenheit = (celsius * 9/5) + 32;
  return fahrenheit;
}

function fahrenheitToCelsius(fahrenheit) {
  let celsius = (fahrenheit - 32) * 5/9;
  return celsius;
}


if (choice === "C" || choice === "c") {
  let result = celsiusToFahrenheit(temp);
  console.log(temp + "°C is equal to " + result.toFixed(2) + "°F");
  alert(temp + "°C is equal to " + result.toFixed(2) + "°F");
}

else if (choice === "F" || choice === "f") {
  let result = fahrenheitToCelsius(temp);
  console.log(temp + "°F is equal to " + result.toFixed(2) + "°C");
  alert(temp + "°F is equal to " + result.toFixed(2) + "°C");
}

else {
  alert("Invalid choice! Please enter 'C' or 'F'.");
}
