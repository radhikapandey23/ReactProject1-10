import React, { useState } from 'react'
import './App.css'
import axios from "axios"

const App = () => {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)

  const getWeather = async () => {

    try {
      const apikey = "0d54507dc02aa86f1a845dd430bb83a8"

      const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
      setWeather(res.data)



    } catch {
      setWeather("city not found")
    }
  }
  console.log(weather)
  return (
    <div className='container'>
      <div className="card">
        <h1>Weather App</h1>

        <input type="text" value={city}
          placeholder='Enter City' onChange={(e) => setCity(e.target.value)} />

        <button onClick={getWeather}>Search</button>

        {weather && (
          <div className="weather">
            <h2>{weather.name}</h2>
            <h3>{weather.main.temp}°C</h3>
            <p>{weather.weather[0].main}</p>

            <div className="weather-details">
              <div className="detail-box">
                <h4>Humidity</h4>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="detail-box">
                <h4>Wind</h4>
                <p>{weather.wind.speed} km/h</p>
              </div>
            </div>
          </div>
        )}


      </div>
    </div>
  )
}

export default App