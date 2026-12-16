import React from "react";

const FiveDayForecast = ({ forecastData }) => {
  // Format date to show as 'DD MMM' (e.g., '07 Dec')
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
    }).format(date);
  };

  // Helper function to group forecasts by day
  const groupByDay = (forecastList) => {
    const grouped = {};

    forecastList.forEach((item) => {
      const date = new Date(item.dt_txt);
      const dateString = date.toISOString().split("T")[0]; // Use 'YYYY-MM-DD' format for grouping
      if (!grouped[dateString]) {
        grouped[dateString] = [];
      }
      grouped[dateString].push(item);
    });

    return grouped;
  };

  // Get 5 days of forecast data
  const groupedForecast = groupByDay(forecastData.list);

  // Convert grouped data into an array of 5 days
  const dailyForecasts = Object.keys(groupedForecast).slice(0, 5).map((dateKey) => {
    const dayForecast = groupedForecast[dateKey];

    // Calculate average temperature for the day
    const avgTemp =
      dayForecast.reduce((sum, item) => sum + item.main.temp, 0) / dayForecast.length;
    
    // Get the main weather description (pick the first one)
    const weatherDescription = dayForecast[0].weather[0].description;

    return {
      date: dateKey,
      avgTemp: Math.round(avgTemp),
      weatherDescription,
    };
  });

  return (
    <div
      style={{
        backgroundColor: "#4B5563",
        color: "white",
        borderRadius: "0.5rem",
        width: "200px",
        paddingLeft: "15px",
        paddingRight: "15px",
        paddingTop: "15px",
        paddingBottom: "5px",
      }}
    >
      {dailyForecasts.map((item, index) => (
        <div
          key={index}
          style={{
            marginBottom: "25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: "15px", fontWeight: "bold" }}>
              {item.avgTemp}°C
            </div>
          </div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "bold" }}>
              {formatDate(item.date)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "15px" }}>{item.weatherDescription}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FiveDayForecast;
