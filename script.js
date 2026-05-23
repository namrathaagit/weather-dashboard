const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const weatherResult = document.getElementById("weatherResult");

const apiKey = "cfed59ef5de534962bea25fc2aaf5d75";

async function getWeather(city) {

  weatherResult.innerHTML = "Loading...";

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
      throw new Error(data.message);
    }

    weatherResult.innerHTML = `
      <div class="weather-card">

        <h2>
          ${data.name}, ${data.sys.country}
        </h2>

        <p>
          🌡 Temperature: ${data.main.temp}°C
        </p>

        <p>
          💧 Humidity: ${data.main.humidity}%
        </p>

        <p>
          🌬 Wind Speed: ${data.wind.speed} m/s
        </p>

      </div>
    `;

  } catch (error) {

    weatherResult.innerHTML = `
      <p class="error">
        ${error.message}
      </p>
    `;

  }

}

searchBtn.addEventListener("click", () => {

  const city = cityInput.value.trim();

  if (city !== "") {
    getWeather(city);
  }

});