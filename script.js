const apiKey = "b0f05f816bcf4efa83e40140251809";
const apiUrl = "http://api.weatherapi.com/v1/current.json?key=" + apiKey + "&q=";

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city === "") return;

  try {
    const response = await fetch(apiUrl + city + "&aqi=yes");
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();

    // Update DOM
    cityElement.textContent = data.location.name;
    tempElement.textContent = data.current.temp_c + "°C";
    humidityElement.textContent = data.current.humidity + "%";
    windElement.textContent = data.current.wind_kph + " km/h";
    weatherIcon.src = "https:" + data.current.condition.icon;
    weatherIcon.alt = data.current.condition.text;

  } catch (error) {
    alert("Error: " + error.message);
  }
});
