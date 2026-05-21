const celsiusInputEl = document.getElementById("celsius");
const fahrenheitInputEl = document.getElementById("Fahrenheit");
const kelvinInputEl = document.getElementById("Kelvin");

// conversion function
function convertTemperature(){
const c = parseFloat(celsiusInputEl.value);

// validation
if(isNaN(c)){
fahrenheitInputEl.value = "";
kelvinInputEl.value="";
  return;
}

// calculation (store in separate numeric variable)
const fahrenheit =(c*9/5)+32;
const kelvin = c+273.25;

// update DOM - format to 2 decimal places
fahrenheitInputEl.value =
fahrenheit.toFixed(2);
kelvinInputEl.value = kelvin.toFixed(2);
}

// jab user celsius input change kare, conversionn chal jaye
celsiusInputEl.addEventListener('input',convertTemperature);