import './App.css'
import Navbar from '../src/components/Navbar'
import TodayHighlights from '../src/components/TodayHighlights';
import React,{ useEffect, useState } from 'react'
import FiveDayForecast from "../src/components/fiveday";
import Mainweather from '../src/components/Mainweather';

import axios from "axios";


const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setcity] = useState('London');
  const [airQualityData, setAirQualityData]=useState(null);
  const[fiveDayForecast, setFiveDayForecast]=useState(null);

  useEffect(() => {
    fetchweatherData(city)

  }, [city])

  const fetchAirQualityData = (lat, lon)=>{
    const APT_KEY = 'c7c9ef0bf873ebb7b87791b276d21968'
    axios.get(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${APT_KEY}`)
    .then(response =>{
      setAirQualityData(response.data.list[0]);

    })
    .catch(error => console.error('Error fetching the air quality data:', error));

    
  };



  const fetchweatherData = (city) => {
    const API_KEY = 'c7c9ef0bf873ebb7b87791b276d21968'
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
      setWeatherData(data);
      console.log(JSON.stringify(data));
      fetchAirQualityData(data.coord.lat, data.coord.lon); 
      axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`)
      .then(response => {
        setFiveDayForecast(response.data);
      })
      .catch(error => console.error('Error fetching the 5-day forecast data:', error));
  
    })
    .catch(error => console.error('Error fetching the weather data:', error));
};

  const handleSearch = (searchedCity) => {
    setcity(searchedCity);
  };

  return (
    <div>
      <Navbar onSearch={handleSearch} />
      {weatherData && airQualityData&& (
        <div style={{ display: 'flex', padding: '30px', gap: '20px' }}>
          <div style={{ flex: '1', marginRight: '10px' }}>
            <Mainweather weatherData={weatherData} />
            <p style={{ fontWeight: "700", fontSize: "20px", marginTop: "20px" }}>5 Days Forecast</p>
            {fiveDayForecast && <FiveDayForecast forecastData={fiveDayForecast} />}

          </div>
          <div style={{display:'flex',flexDirection:'column',flex:'0.5',gap:'20px'}}>
            <TodayHighlights weatherData={weatherData} airQualityData={airQualityData}/>
             </div>
        </div>
      )}
    </div>


  );
}

export default WeatherDashboard;
