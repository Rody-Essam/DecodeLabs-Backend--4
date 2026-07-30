const express = require("express");
const axios = require("axios");

const app = express();

app.get("/weather", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.23&current_weather=true"
    );

    const weather = response.data.current_weather;

    res.json({
      temperature: weather.temperature,
      windspeed: weather.windspeed,
      weathercode: weather.weathercode
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching weather data"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});