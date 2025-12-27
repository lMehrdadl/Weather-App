import { getWeatherData, forecastData } from "./utils/httpReq.js";
import { toCelcious, showDay } from "./utils/functions.js";
import { showModal, removeModal } from "./utils/modal.js";

const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const showWeather = document.getElementById("showWeather");
const loader = showWeather.querySelector("span");
const showForecast = document.getElementById("showForecast");
const modalButton = document.getElementById("modal-button");

const createForecast = (list) => {
  showForecast.innerHTML = "";
  list.forEach((i) => {
    const { dt_txt, main, weather } = i;
    const forcastJSX = `
      <div class="forecast">
          <img src="https://openweathermap.org/img/wn/${
            weather[0].icon
          }.png" alt="icon">
          <h3>${showDay(new Date(dt_txt).getDay())}</h3>
          <p>${toCelcious(main.temp)} °C</p>
          <p>${weather[0].main}</p>
      </div>
    `;
    showForecast.innerHTML += forcastJSX;
  });
};

const renderForecast = async (cityName) => {
  const forcastedData = await forecastData(cityName);
  const { list: listOfHours } = forcastedData;
  const filteredForecast = listOfHours.filter((i) => {
    const time = new Date(i.dt_txt);
    return time.getHours() === 12;
  });
  filteredForecast.shift();
  createForecast(filteredForecast);
};

const renderCurrWeather = async (data) => {
  showWeather.innerHTML = `<span class="loader"></span>`;
  const cityData = await data;
  const {
    name,
    sys: { country },
    main,
    wind,
    weather,
  } = cityData;
  const weatherJSX = `
        <h3>${name} <span id="country">, ${country}</span></h3>
        <div id="weatherInfo">
            <img src="https://openweathermap.org/img/wn/${
              weather[0].icon
            }.png" alt="icon">
            <p id="condition">${weather[0].main}</p>
            <p id="temprature">${toCelcious(main.temp)} °C</p>
        </div>
        <div id="moreInfo">
            <p id="humidity">Humidity: <span>${main.humidity} %</span></p>
            <p id="windSpeed">Wind Speed:  <span>${wind.speed} m/s</span></p>
        </div>
  `;
  showWeather.innerHTML = weatherJSX;
};

const locationHandler = async () => {
  const deafultCity = getWeatherData("Shahriar");
  await renderCurrWeather(await deafultCity);
  await renderForecast("shahriar");
};

const enterHandler = async (event) => {
  if (event.keyCode === 13) {
    const cityName = cityInput.value;
    if (!cityName) {
      showModal("Please Enter a Location!");
    }
    const data = getWeatherData(cityName);
    renderCurrWeather(data);
    renderForecast(cityName);
  } else {
    return;
  }
};

const searchHandler = async () => {
  const cityName = cityInput.value;
  if (!cityName) {
    showModal("Please Enter a Location!");
  }
  const data = getWeatherData(cityName);
  renderCurrWeather(data);
  renderForecast(cityName);
};

searchButton.addEventListener("click", searchHandler);
modalButton.addEventListener("click", removeModal);
document.addEventListener("DOMContentLoaded", locationHandler);
window.addEventListener("keyup", enterHandler);
