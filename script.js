const apiKey = "903cb1c142245e515476ecbe14899493";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const icon = document.querySelector(".weather-icon");
const body = document.querySelector("body");

const weatherIcons = {
  Clear: "assets/clear.png",
  Clouds: "assets/cloud.png",
  Rain: "assets/rain.png",
  Drizzle: "assets/drizzle.png",
  Snow: "assets/snow.png",
  Mist: "assets/mist.png",
  Haze: "assets/haze.png",
  Thunderstorm: "assets/storm.png",
  Overcast: "assets/overcast.png",
  Default: "assets/default.png",
};

async function fetchWeather(city) {
  try {
    const response = await fetch(apiUrl + city +`&appid=${apiKey}`);
    if (!response.ok) throw new Error("Location not found");
    const data = await response.json();
    updateUI(data);
  } catch (err) {
    document.querySelector(".city").textContent = "Location not found";
    document.querySelector(".temp").textContent = "--°C";
    document.querySelector(".desc").textContent = "";
    icon.src = weatherIcons.Default;
    setBackground("default-bg");
  }
}

function updateUI(data) {
  document.querySelector(".city").textContent =`${data.name}, ${data.sys.country}`;
  document.querySelector(".temp").textContent =`${Math.round(data.main.temp)}°C`;
  document.querySelector(".desc").textContent = data.weather[0].description;
  document.querySelector(".humidity").textContent =`${data.main.humidity}%`;
  document.querySelector(".wind").textContent =`${data.wind.speed} km/h`;

  const condition = data.weather[0].main;
  icon.src = weatherIcons[condition] || weatherIcons.Default;

  // Dynamic background change
  switch (condition) {
    case "Clear": setBackground("sunny-bg"); break;
    case "Rain": case "Drizzle": setBackground("rainy-bg"); break;
    case "Clouds": setBackground("cloudy-bg"); break;
    case "Mist": case "Haze": setBackground("misty-bg"); break;
    case "Thunderstorm": setBackground("stormy-bg"); break;
    case "Snow": setBackground("snowy-bg"); break;
    default: setBackground("default-bg");
  }

  document.querySelector(".weather-card").style.animation = "fadeIn 0.8s ease";
}

function setBackground(className) {
  body.className = className;
}

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city) fetchWeather(city);
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    if (city) fetchWeather(city);
  }
});

// Auto locate on load
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const url =`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
        const res = await fetch(url);
        const data = await res.json();
        updateUI(data);
      },
      () => fetchWeather("Kolkata")
    );
  } else {
    fetchWeather("Kolkata");
  }
});