import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

export const Hourly = ({hourlyData}) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const [information, setInformation] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("weatherData");
    if (data) {
      setInformation(JSON.parse(data));
    } else {
      setInformation(null);
    }
  }, []);

  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    if (hourlyData && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      const labels = hourlyData.map((entry) => {
        const date = entry.time
        return date;
      });
      const temperatures = hourlyData.map((entry) => entry.temp);
      chartRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels: labels,
          datasets: [
            {
              label: "Temperature (°C)",
              data: temperatures,
              borderColor: "#FFB36C",
              
              fill: true,
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: true,
              position: "top",
            },
            title: {
              display: true,
            },
          },
          scales: {
            x: {
              title: {
                display: true,
                text: "Time",
              },
            },
            y: {
              title: {
                display: true,
                text: "Temperature (°C)",
              },
              beginAtZero: true,
            },
          },
        },
      });
    }

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [hourlyData, information]);

  if (hourlyData) {
  return (
    <>
      <div className="hourly">
        <h3>Hourly Forecast</h3>
        <canvas ref={canvasRef} />
      </div>
      </>
  );
}
};