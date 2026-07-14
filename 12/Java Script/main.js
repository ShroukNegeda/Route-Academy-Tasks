const API_KEY = "b3784572abe548d3b8a185920253010"; 
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submit");
const forecastContainer = document.getElementById("forecast");

async function getWeather(city = "Cairo") {
  try {
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

function displayWeather(data) {
  const days = data.forecast.forecastday;

  forecastContainer.innerHTML = days
    .map((day, index) => {
      const date = new Date(day.date);
      const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
      const temp = day.day.avgtemp_c;
      const condition = day.day.condition.text;
      const icon = day.day.condition.icon;
      const maxTemp = day.day.maxtemp_c;
      const minTemp = day.day.mintemp_c;

      return `
        <div class="forecast ${index === 0 ? "today" : ""}">
          <div class="forecast-header">
            <div class="day">${weekday}</div>
            <div class="date">${date.getDate()} ${date.toLocaleString("en-US", { month: "long" })}</div>
          </div>
          <div class="forecast-content">
            <div class="location">${data.location.name}</div>
            <div class="degree">${temp}<sup>°</sup>C</div>
            <div class="forecast-icon">
              <img src="${icon}" alt="${condition}">
            </div>
            <small>${minTemp}<sup>°</sup> / ${maxTemp}<sup>°</sup></small>
            <div class="custom">${condition}</div>
          </div>
        </div>
      `;
    })
    .join("");
}

submitBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) getWeather(city);
});

getWeather("Cairo");