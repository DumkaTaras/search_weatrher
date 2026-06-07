import React, { useState, useEffect } from "react";

import { TbReload } from "react-icons/tb";
import { FaRegHeart } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FcLike } from "react-icons/fc";

import MoreInfo from "./moreInfo";
import {Hourly} from "./hourly";
import { Weekly } from "./weekly";

export const Render_Weather_Card = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [wasLiked, setLiked] = useState(0);
  const [show,setShow] = useState(false);
  const [city,setCity] = useState("");
  const [error,setError] = useState("");
  const [forecast, setForecast] = useState([]);
  const [weekly,setWeekly] = useState([])
  const [showWeekly,setShowWeekly] = useState(false)
  const [cityName,setCityName] = useState("");

  const my_API = import.meta.env.VITE_OPENWEATHER_API_KEY;

  React.useEffect(() => {
    const loadData = () => {
      const data = localStorage.getItem("weatherData");
      if (data) {
        setWeatherData(JSON.parse(data));
      }
    };

    loadData();
    window.addEventListener("weather-updated", loadData);
    return () => window.removeEventListener("weather-updated", loadData);
  }, []);

  React.useEffect(() => {
    const auto = localStorage.getItem("autoFetchHourly");
    const coords = localStorage.getItem("autoFetchHourlyCoords");
    if (weatherData && auto === "true") {
      if (coords) {
        try {
          const parsed = JSON.parse(coords);
        } catch (e) {
          const cityName = weatherData.name + (weatherData.sys?.country ? ',' + weatherData.sys.country : '');
          
        }
      } else {
        const cityName = weatherData.name + (weatherData.sys?.country ? ',' + weatherData.sys.country : '');
        
      }
      localStorage.setItem("showHourly", JSON.stringify(true));
      localStorage.removeItem("autoFetchHourly");
      localStorage.removeItem("autoFetchHourlyCoords");
    }
  }, [weatherData]);

  useEffect(() => {
    setShow(false);
    setShowWeekly(false);
    setForecast([]);
  }, [weatherData]);


  let time_minutes = new Date().getMinutes();
  if (time_minutes < 10) {
    time_minutes = String("0" + time_minutes);
  }

  const hendleLike = () => {

    if (wasLiked === 0) {
      setLiked(1);
    } else {
      setLiked(0);
    }
  };

      const hourly_data = localStorage.getItem("hourlyData");

      const search_Hourly = () =>{
        setCityName(weatherData.name);
        if (forecast.length < 40 || hourly_data || cityName === weatherData.name) {
            const parsed = JSON.parse(hourly_data);
            for (let i = 0; i < parsed.list.length; i++) {
              const date = new Date(parsed.list[i].dt * 1000);
              const hours = date.getHours();
              const minutes = date.getMinutes();
              const time = `${hours}:${minutes < 10 ? '0' : ''}${minutes}`;
              const temp = parsed.list[i].main.temp;
              const weather = parsed.list[i].weather[0].description;
              setForecast(prev => [...prev, { time, temp }]);
          }
      }
}

const search_Weekly = () =>{
  let data_json = JSON.parse(hourly_data);
  for(let i = 0; i < data_json.list.length; i++){
    const date_ = new Date(data_json.list[i].dt * 1000);
    const temp = data_json.list[i].main.temp;
    const weather = data_json.list[i].weather[0].description;
    const date = `${date_.getUTCDate()}.${date_.getMonth() + 1}.${date_.getUTCFullYear()}`;
    
    if(data_json.list[i].dt_txt.includes("12:00:00") && !weekly.some(item => item.date === date)){
      setWeekly(prev => [...prev, {date,temp,weather, img: data_json.list[i].weather[0].icon}]);
    }
  }
}


  const hendleShow = () => {
    setShow(true);
  }
  return (<>
    <div className="Card">
      {weatherData !== null && (
        <div className="weatherCard">
          <div className="city">
            <h4>{weatherData.name}</h4>
            <h4>{weatherData.sys.country}</h4>
          </div>
          <div className="Time">
            <h2>
              {new Date().getHours()}:{time_minutes}
            </h2>
          </div>
          <div className="Buttons">
            <button className="Hourly_forecast" onClick={async () => {
              search_Hourly();
            }}>
              Hourly forecast
            </button>
            <button onClick={()=>{
              setShowWeekly(true)
              search_Weekly();
            }} className="Weekly_forecast">Weekly forecast</button>
          </div>
          <div className="day">
            <p>
              {new Date().getUTCDate()}.{new Date().getMonth() + 1}.
              {new Date().getUTCFullYear()}
            </p>
          </div>
          <img
            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`}
            alt="logotype"
          />

          <div className="Temp">
            <p>{Math.round(weatherData.main.temp)}°C</p>
          </div>

          <div className="Another">
            <div
              className="reload"
              onClick={() => {
                location.reload();
              }}
            >
              <TbReload size={25} />
            </div>
            <div
              className="like"
              onClick={() => {
                hendleLike();
              }}
            >
              {(wasLiked === 1 && <FcLike size={25} />) || (
                <FaRegHeart color="red" size={25} />
              )}
            </div>
            <button className="See_more" onClick={()=>{
                hendleShow();
                }}>See more</button>
            <div
              className="delete"
              onClick={() => {
                localStorage.removeItem("weatherData");
                location.reload();
              }}
            >
              <RiDeleteBin6Line size={25} />
            </div>
          </div>
        </div>
      )}
    </div>
    {show&&(
    <MoreInfo/>
    )}
    {forecast.length>0 && (
      <Hourly hourlyData={forecast} weatherData={weatherData}/>
    )}

    {showWeekly&&(
      <Weekly data={weekly}/>
    )}
    </>
  );
};
