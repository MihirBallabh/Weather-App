import React from 'react'

export default function Container(props) {
  const { main, name, sys, weather, wind } = props.data || {};
  const isDay = props.isDay;
  const error = props.error;
  const temp = main?.temp;
  const feelsLike = main?.feels_like;
  const tempMin = main?.temp_min;
  const tempMax = main?.temp_max;
  const city = name;
  const country = sys?.country;
  const description = weather?.[0]?.description;
  const icon = weather?.[0]?.icon;
  const windSpeed = wind?.speed;
  const humidityVal = main?.humidity;
  const pressureVal = main?.pressure;
  
  // Format time
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  console.log('data->', temp, city, country);
  
  return (
    <div>
      {error ? (
        <div className="no-data-container">
          <div className="no-data-icon">❌</div>
          <h2>{error}</h2>
          <p>Please try again with a valid city name</p>
        </div>
      ) : !city ? (
        <div className="no-data-container">
          <div className="no-data-icon">🌍</div>
          <h2>Enter city name</h2>
          <p>Type a city name in the search box above</p>
        </div>
      ) : (
        <div className='container'>
          {/* Main Weather Display */}
          <div className="weather-main">
            <div className="temp-display">
              <h1>{Math.round(temp)}°C</h1>
              <p className="feels-like">Feels like {Math.round(feelsLike)}°C</p>
            </div>
            
            <div className="location-display">
              <h2>{city}, {country}</h2>
              <p className="description">{description}</p>
            </div>
          </div>

          {/* Weather Icon */}
          {icon && (
            <div className="weather-icon">
              <img 
                src={`https://openweathermap.org/img/wn/${icon}@4x.png`} 
                alt={description}
              />
            </div>
          )}

          {/* Detailed Weather Info Grid */}
          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-icon">🌡️</span>
              <span className="detail-label">Temp Min</span>
              <span className="detail-value">{Math.round(tempMin)}°C</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🔥</span>
              <span className="detail-label">Temp Max</span>
              <span className="detail-value">{Math.round(tempMax)}°C</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">💧</span>
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{humidityVal}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">💨</span>
              <span className="detail-label">Wind</span>
              <span className="detail-value">{windSpeed} m/s</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">📊</span>
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{pressureVal} hPa</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🌅</span>
              <span className="detail-label">Sunrise</span>
              <span className="detail-value">{formatTime(sys?.sunrise)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-icon">🌇</span>
              <span className="detail-label">Sunset</span>
              <span className="detail-value">{formatTime(sys?.sunset)}</span>
            </div>
          </div>

{/* Day/Night Indicator - using isDay prop from App.jsx */}
          <div className="day-night-indicator">
            <span className="indicator-icon">
              {isDay ? '☀️' : '🌙'}
            </span>
            <span className="indicator-text">
              {isDay ? 'Day' : 'Night'}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
