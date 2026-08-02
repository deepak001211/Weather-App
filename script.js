const apiKey = "d65f2f859447b04a9d17a2dfd672962d";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = "<p style='color:red;'>Please enter a city name.</p>";
        return;
    }

    weatherResult.innerHTML = "Loading...";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
console.log(response);
        const data = await response.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = "<p style='color:red;'>City not found!</p>";
            return;
        }

        const icon = data.weather[0].icon;

weatherResult.innerHTML = `
<h2>${data.name}</h2>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">
<p>🌡️ Temperature: ${data.main.temp}°C</p>
<p>💧 Humidity: ${data.main.humidity}%</p>
<p>☁️ Weather: ${data.weather[0].description}</p>
<p>💨 Wind Speed: ${data.wind.speed} m/s</p>
`;

    } catch (error) {
        weatherResult.innerHTML = "<p style='color:red;'>Something went wrong!</p>";
    }
});
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});
const locationBtn = document.getElementById("locationBtn");