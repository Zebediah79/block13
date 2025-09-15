// Function for the conversion calculation from Fahrenheit to Celsius.
function convertToCelsius(Fahrenheit) {
  return (Fahrenheit - 32) * (5 / 9);
}

function describeTemperature() {
  // prompt user for temperature input
  const temperature = prompt("Please enter the temperature in Farenheit:");

  //   call the conversion function.
  const tempC = convertToCelsius(temperature);

  //   show the the temperature and corresponding description.
  if (tempC < 0) {
    alert(
      `The temperature you entered is ${temperature} °F which is equal to ${tempC} °C. That's very cold.`
    );
  } else if (tempC >= 0 && tempC < 20) {
    alert(
      `The temperature you entered is ${temperature} °F which is equal to ${tempC} °C. That's cold.`
    );
  } else if (tempC >= 20 && tempC < 30) {
    alert(
      `The temperature you entered is ${temperature} °F which is equal to ${tempC} °C. That's warm.`
    );
  } else if (tempC >= 30 && tempC < 40) {
    alert(
      `The temperature you entered is ${temperature} °F which is equal to ${tempC} °C. That's hot.`
    );
  } else if (tempC >= 40) {
    alert(
      `The temperature you entered is ${temperature} °F which is equal to ${tempC} °C. That's very hot.`
    );
  } else {
    return alert(`No temperature available.`); // response if value input is of type string.
  }
}

// Invoke the main function to prompt user for temperature,
// convert the temperature from Fahrenheit to Celsius, and
// respond with an alert the temperature value and describe
// the temperature.
describeTemperature();
