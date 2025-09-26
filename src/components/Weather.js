import React, { useState, useEffect } from 'react';

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = '0dca6522556c6a016a3cc6dac9aa2c80';

  const getWeatherIcon = (weatherMain) => {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return { icon: '☀️', class: 'sunny' };
      case 'clouds':
        return { icon: '☁️', class: 'cloudy' };
      case 'rain':
        return { icon: '🌧️', class: 'rainy' };
      case 'drizzle':
        return { icon: '🌦️', class: 'rainy' };
      case 'thunderstorm':
        return { icon: '⛈️', class: 'stormy' };
      case 'snow':
        return { icon: '❄️', class: 'cloudy' };
      default:
        return { icon: '🌤️', class: 'cloudy' };
    }
  };

  const fetchWeather = async () => {
    try {
      setLoading(true);
      // Buscar directamente por Santiago, CL para asegurar que sea Santiago de Chile
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=Santiago,CL&lang=es&units=metric&appid=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('Error al cargar el clima');
      }
      
      const data = await response.json();
      setWeatherData(data);
      setError(null);
    } catch (error) {
      console.error('Error fetching weather:', error);
      setError('No se pudo cargar el clima');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (API_KEY === 'TU_API_KEY_AQUI' || !API_KEY) {
      setError('API Key requerida');
      setLoading(false);
      return;
    }
    
    fetchWeather();
    
    // Actualizar cada 30 minutos
    const interval = setInterval(fetchWeather, 1800000);
    
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="weather-container weather-error">
        <div>❌ {error}</div>
      </div>
    );
  }

  if (loading || !weatherData) {
    return (
      <div className="weather-container">
        <div className="weather-loading">Cargando clima de Santiago...</div>
      </div>
    );
  }

  const { icon, class: iconClass } = getWeatherIcon(weatherData.weather[0].main);

  return (
    <div className="weather-container">
      <div className="weather-location">{weatherData.name}, Chile</div>
      <div className="weather-info">
        <div>
          <div className="weather-temp">{Math.round(weatherData.main.temp)}°C</div>
          <div className="weather-desc">{weatherData.weather[0].description}</div>
        </div>
        <div className={`weather-icon ${iconClass}`}>{icon}</div>
      </div>
    </div>
  );
};

export default Weather;