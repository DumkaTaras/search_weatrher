import React,{useState} from "react";

export const Weekly = (data) =>{

    return(
        <>
        <div className="weekly_forecast">
            <h3>Weekly Forecast</h3>
            <ul className="list">
                {data.data.map((item,index)=>{
                    return(
                        <li key={index}>
                            <p>{item.date}</p>
                            <div className="img">
                                <img src={`http://openweathermap.org/img/wn/${item.img}.png`}/>
                                <p>{item.temp}°C</p>
                            </div>
                            <p>{item.weather}</p>
                        </li>
                    )
                })}
            </ul>
        </div>
        </>
    )
}