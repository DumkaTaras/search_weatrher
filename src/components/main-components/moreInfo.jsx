import React from "react";
import image1 from "./images/feels_like.png";
import image2 from "./images/rain.png";
import image3 from "./images/image 12.png"
import image4 from "./images/image 10.png"
import image5 from "./images/image 11.png"

export const MoreInfo = () => {
  let information = JSON.parse(localStorage.getItem("weatherData"));
  if (information !== null)
    return (
      <div className="moreInfo">
        <div className="container">
          <div className="card">
            <p>feels like</p>
            <h3>{information.main.feels_like}</h3>
            <br />
            <img src={image1} alt="Feels like" />
          </div>
          <div className="card">
            <p>Min ℃</p>
            <h3>{information.main.temp_min}℃</h3>
            <br /><br />
            <p>Max ℃</p>
            <h3>{information.main.temp_max}℃</h3>
          </div>
          <div className="card">
            <p>Humidity</p>
            <h3>{information.main.humidity}%</h3>
            <br />
            <img src={image2} alt="logo" />
          </div>
          <div className="card">
            <p>Pressure</p>
            <h3>{information.main.pressure}Pa</h3>
            <br />
            <img src={image3} alt="logo" />
          </div>
          <div className="card">
            <p>Wind speed</p>
            <h3>{information.wind.speed} m/s</h3>
            <br />
            <img src={image4} alt="logo" />
          </div>
          <div className="card">
            <p>Visibility</p>
            <h3>{information.visibility}</h3>
            <br />
            <img src={image5} alt="logo" />
          </div>
        </div>
      </div>
    );
};

export default MoreInfo;
