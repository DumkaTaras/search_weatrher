import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";

const my_API = import.meta.env.VITE_OPENWEATHER_API_KEY;

export const Search_Weather = () => {
    const [city, setCity] = useState("");
    const [error, setError] = useState("");

    const handleSearch = (city) => {
        if (!city.trim()) {
            setError("Введи назву міста");
            return;
        }

        fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${my_API}&units=metric&lang=ua`
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.cod !== 200) {
                    setError("Місто не знайдено");
                    return;
                }

                setError("");
                localStorage.setItem("weatherData", JSON.stringify(data));
                if (data.coord && data.coord.lat != null && data.coord.lon != null) {
                    localStorage.setItem("autoFetchHourlyCoords", JSON.stringify({ lat: data.coord.lat, lon: data.coord.lon }));
                }
                localStorage.setItem("autoFetchHourly", "true");
                window.dispatchEvent(new Event("weather-updated"));
            })
            .catch((error) => {
                console.error("Error fetching weather data:", error);
                setError("Помилка завантаження");
            });
    };

    const hendleHourly = (city) => {
        fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${my_API}&units=metric&lang=ua`
        )
            .then((response) => response.json())
            .then((data) => {
                localStorage.setItem("hourlyData", JSON.stringify(data));
            })
            .catch((error) => {
                console.error("Error fetching hourly weather data:", error);
            });
    };

    const total_Date = () =>{
        const date = new Date();
        const years = date.getFullYear();
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = months[date.getMonth()];
        const day = date.getDate();
        return <p>{month} {years}, {day}<sup>th</sup></p>;
    }
    let currentDate = total_Date();

    return (
        <div className="searching_Background">
            <h1 style={{ textAlign: "center", paddingBottom: "60px", color: "white" }}>
                Weather Dashboard
            </h1>

            <div className="just_info">
                <p>Create your personal list of favorite cities and always be aware of the weather.</p>
                <div className="line"></div>
                {currentDate}
            </div>

            <div className="searchBar">
                <input
                    type="text"
                    placeholder="Search location..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch(city);
                        }
                    }}
                />

                <button
                    className="Search"
                    onClick={() => {
                        handleSearch(city);
                        hendleHourly(city);
                    }}
                >
                    <CiSearch size={25} />
                </button>
            </div>

            {error && (
                <p style={{ color: "red", textAlign: "center", marginTop: "15px" }}>
                    {error}
                </p>
            )}
        </div>
    );
};