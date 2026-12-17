
const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');

const weather_img = document.querySelector('.weather-image');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');

const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');


async function checkWeather(city) {

    const api_key = "4e7d228e04c9768e997f41b682e09389";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${api_key}`;

    try {

        const response = await fetch(url);
        const weather_data = await response.json();

        if (Number(weather_data.cod) !== 200) {

            location_not_found.style.display = "flex";
            weather_body.style.display = "none";

            console.log(weather_data.message);

            return;
        }



        location_not_found.style.display = "none";
        weather_body.style.display = "flex";



        temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}<sup>°C</sup>`;



        description.innerHTML = weather_data.weather[0].description;

        humidity.innerHTML = `${weather_data.main.humidity}%`;

        wind_speed.innerHTML = `${(weather_data.wind.speed * 3.6).toFixed(1)} Km/h`;

        switch (weather_data.weather[0].main) {
            case 'Clouds':
                weather_img.src = "./images/cloud.png";
                break;
            case 'Clear':
                weather_img.src = "./images/clear.png";
               break;
            case 'Rain':
                weather_img.src = "./images/rain.png";
                break;
            case 'Drizzle':
                weather_img.src = "./images/rain.png";
                break;
            case 'Mist':
            case 'Haze':
            case 'Fog':
              weather_img.src = "./images/mist.png";
                break;
            case 'Snow':
                weather_img.src = "./images/snow.png";
                break;
            default:
                weather_img.src = "./images/cloud.png";
                break;
        }
    }
    catch (error) {
        console.log("Something went wrong:", error);
        location_not_found.style.display = "flex";
        weather_body.style.display = "none";

    }
}
searchBtn.addEventListener('click', () => {

    const city = inputBox.value.trim();

    if (city !== "") {
        checkWeather(city);
    }
});
inputBox.addEventListener('keypress', (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }
});
