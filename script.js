const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apikey = "61b3e7658d4224fb4c1aa52beede17f4";

const searchBox = document.getElementById("input");
const searchBtn = document.getElementById("btn");
const weatherIcon = document.getElementById("weather-icon");
const errorBox = document.getElementById("error");
const weatherBox = document.getElementById("weather");

// -------------------- MAIN FUNCTION --------------------
async function weatherCheck(city) {

    // 1️⃣ Empty input handling
    if (city.trim() === "") {
        showError("Please enter a city name");
        return;
    }

    // 2️⃣ Network check
    if (!navigator.onLine) {
        showError("No internet connection. Please check your network.");
        return;
    }

    try {
        const response = await fetch(apiurl + city + `&appid=${apikey}`);

        // 3️⃣ HTTP status handling
        if (response.status === 401) {
            throw new Error("Invalid API key. Please contact admin.");
        }

        if (response.status === 404) {
            throw new Error("City not found. Please check the name.");
        }

        if (response.status >= 500) {
            throw new Error("Server error. Please try again later.");
        }

        const data = await response.json();

        // 4️⃣ Update UI
        updateWeatherUI(data);

    } catch (error) {
        showError(error.message);
    }
}

// -------------------- UI FUNCTIONS --------------------
function updateWeatherUI(data) {
    document.getElementById("city").innerHTML = data.name;
    document.getElementById("temp").innerHTML =
        Math.round(data.main.temp) + " °C";
    document.getElementById("humidity").innerHTML =
        data.main.humidity + "%";
    document.getElementById("wind").innerHTML =
        data.wind.speed + " km/h";

    setWeatherIcon(data.weather[0].main);

    weatherBox.style.display = "block";
    errorBox.style.display = "none";
}

function showError(message) {
    errorBox.innerText = message;
    errorBox.style.display = "block";
    weatherBox.style.display = "none";
}

// -------------------- WEATHER ICON --------------------
function setWeatherIcon(condition) {
    const icons = {
        Clouds: "img/clouds.png",
        Clear: "img/clear.png",
        Rain: "img/rain.png",
        Drizzle: "img/drizzle.png",
        Mist: "img/mist.png",
        Snow: "img/snow.png"
    };

    weatherIcon.src = icons[condition] || "img/clear.png";
}

// -------------------- EVENTS --------------------
searchBtn.addEventListener("click", () => {
    weatherCheck(searchBox.value);
});

// Enter key support
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        weatherCheck(searchBox.value);
    }
});
