import { showModal } from "./modal.js";

const key = "9d7638c34ce7cf34a62d2767b751864f";

const getWeatherData = async (cityName) => {
  try {
    const location = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${key}`
    );
    const locationJson = await location.json();
    const { lat, lon } = locationJson[0];
    const weather = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`
    );
    const weatherJson = await weather.json();
    return weatherJson;
  } catch (error) {
    showModal("Something Went Wrong! :((((((");
  }
};

const forecastData = async (cityName) => {
  try {
    const location = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${key}`
    );
    const locationJson = await location.json();
    const { lat, lon } = locationJson[0];
    const forecast = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${key}`
    );
    const forecastJson = await forecast.json();
    return forecastJson;
  } catch (error) {
    showModal("Something Went Wrong! :((((((");
  }
};

export { getWeatherData, forecastData };
