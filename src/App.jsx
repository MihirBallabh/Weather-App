import { useState, useEffect } from 'react'
import axios from 'axios';
import './App.css';
import Input from './Components/input';
import Container from './Components/container'

export default function App() {
  const [cityName, setCityName] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isDay, setIsDay] = useState(true);
  const [error, setError] = useState('');
  const currentWeatherUrl = "https://api.openweathermap.org/data/2.5/weather";
  const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";
  const apiKey = "4d93a693f12c21fe1a1f3af05d926f35";

  const searchCity = async () => {
    if (cityName.trim()) {
      setError('');
      try {
        // Fetch current weather and forecast in parallel
        const [currentRes, forecastRes] = await Promise.all([
          axios.get(`${currentWeatherUrl}?q=${cityName}&appid=${apiKey}&units=metric`),
          axios.get(`${forecastUrl}?q=${cityName}&appid=${apiKey}&units=metric`)
        ]);
        
        console.log('current->', currentRes.data);
        console.log('forecast->', forecastRes.data);
        
        // Calculate min and max temperature from forecast data
        const temps = forecastRes.data.list.map(item => item.main.temp);
        const minTemp = Math.min(...temps);
        const maxTemp = Math.max(...temps);
        
        // Combine current weather with forecast min/max
        const combinedData = {
          ...currentRes.data,
          main: {
            ...currentRes.data.main,
            temp_min: minTemp,
            temp_max: maxTemp
          }
        };
        
        setWeatherData(combinedData);
        setError('');
      } catch (err) {
        console.log('err->', err);
        // Check if it's a city not found error
        if (err.response && err.response.status === 404) {
          setError('No such city exists or wrong city name');
        } else {
          setError('Unable to fetch weather data. Please try again.');
        }
        setWeatherData(null);
      }
    } else {
      setWeatherData(null);
      setError('');
    }
  }

  // Detect Day or Night based on sunrise/sunset times
  useEffect(() => {
    if (weatherData?.sys) {
      const currentTime = weatherData.dt;
      const sunrise = weatherData.sys.sunrise;
      const sunset = weatherData.sys.sunset;
      
      // Check if current time is between sunrise and sunset
      const isDaytime = currentTime >= sunrise && currentTime < sunset;
      setIsDay(isDaytime);
      console.log('Day/Night check:', { currentTime, sunrise, sunset, isDaytime });
    }
  }, [weatherData]);

  const temperature = weatherData?.main?.temp;
  let appClass = 'weather-default';

  if (temperature !== undefined && temperature !== null) {
    // Temperature-based themes (3 levels as per requirements)
    // HOT: >= 30°C, WARM: 20-29°C, COLD: < 20°C
    if (temperature >= 30) {
      appClass = 'temp-hot';
    } else if (temperature >= 20 && temperature < 30) {
      appClass = 'temp-warm';
    } else {
      appClass = 'temp-cold';
    }
  }

  // Combine temperature class with day/night
  const themeClass = isDay ? 'day' : 'night';
  const combinedClass = `${appClass} ${themeClass}`;

  console.log('city->', cityName);
  return (
    <div className={`app ${combinedClass}`}>
      {/* Stars container for night effect */}
      {!isDay && <div className="stars-container"></div>}
      
      {/* Sun glow effect for hot temperatures */}
      {temperature >= 30 && isDay && <div className="sun-glow"></div>}
      
      <h1>Weather App</h1>
      <Input
        city={cityName}
        setCity={setCityName}
        onSearch={searchCity}
      />
      <Container data={weatherData} isDay={isDay} error={error} />
    </div>

  )
}
