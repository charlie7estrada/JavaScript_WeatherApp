// storing my key in a seperate hidden file:
import {API_KEY} from './config.js';
// insert your key below:
// const API_KEY = '';

//  Get city name input from the form
const myform = document.getElementById('myForm');
const myInput = document.getElementById('searchBar');
const weatherCard = document.querySelector('.weather-card');

//  async function getWeatherData() {

// }

function kelvinToFahrenheit(kelvin) {
  return ((kelvin - 273.15) * 9/5 + 32).toFixed(1);
};

const getWeather = async (city) => {
    
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`);
        const data = await response.json();

        // city name, high, low, forecast, humidity

        const weatherData = {
            name: data.name,
            high: kelvinToFahrenheit(data.main.temp_max),
            low: kelvinToFahrenheit(data.main.temp_min),
            forecast: data.weather[0].description,
            humidity: data.main.humidity
        }

        return weatherData;
    } catch (error) {
        console.error('Error retrieving weather data', error);
    }

}

const displayWeather = (weatherData) => {
    weatherCard.innerHTML = ''; // Clear previous results
    
    const myCard = document.createElement('div');
    myCard.className = 'my-card';

    myCard.innerHTML = `
        <div class="info">
            <h3>${weatherData.name}</h3>
            <p>High:${weatherData.high}°F</p>
            <p>Low:${weatherData.low}°F</p>
            <p>Forecast:${weatherData.forecast}</p>
            <p>Humidity:${weatherData.humidity}%</p>
        </div>
    `;

    weatherCard.appendChild(myCard);
};

myform.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = myInput.value;
  const data = await getWeather(city);
  displayWeather(data);
});