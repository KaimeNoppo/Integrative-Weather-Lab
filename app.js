const citySelect = document.getElementById("city-select");
const fetchBtn = document.getElementById("fetch-btn");
const outputDiv = document.getElementById("output");

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  outputDiv.innerHTML = "<p>Loading weather data...</p>";

  try {
    const response = await fetch(url);

    // HTTP Status Validation (handles 4xx and 5xx errors)
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} (${response.statusText})`);
    }

    const data = await response.json();

    // Check that the expected JSON data exists
    if (!data.current_weather) {
      throw new Error("Malformed payload: missing current_weather data.");
    }

    const { temperature, windspeed } = data.current_weather;

    outputDiv.innerHTML = `
      <p><strong>Temperature:</strong> ${temperature} °C</p>
      <p><strong>Wind Speed:</strong> ${windspeed} km/h</p>
    `;
  } catch (error) {
    // Shows a friendly error message in #output instead of failing silently
    outputDiv.innerHTML = `<p style="color: red;"><strong>Error:</strong> ${error.message}</p>`;
  }
}

fetchBtn.addEventListener("click", () => {
  const [lat, lon] = citySelect.value.split(",");
  fetchWeather(lat, lon);
});
