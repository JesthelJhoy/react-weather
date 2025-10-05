import React, { useState } from "react";
import axios from "axios";
import ReactAnimatedWeather from "react-animated-weather";

function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4a023e13f571a05co054c10eb0t37f34";

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError("");
    setWeather(null);

    if (!query) {
      setError("Please enter a city name.");
      return;
    }

    try {
      const response = await axios.get(
        "https://api.shecodes.io/weather/v1/current?query={query}&key={key}",
        {
          params: {
            query: query,
            key: API_KEY,
          },
        }
      );

      setWeather(response.data);
    } catch (err) {
      setError("City not found. Please try again.");
    }
  };

  const getIcon = (icon) => {
    switch (icon) {
      case "clear-day":
        return "CLEAR_DAY";
      case "clear-night":
        return "CLEAR_NIGHT";
      case "cloudy":
        return "CLOUDY";
      case "fog":
        return "FOG";
      case "partly-cloudy-day":
        return "PARTLY_CLOUDY_DAY";
      case "partly-cloudy-night":
        return "PARTLY_CLOUDY_NIGHT";
      case "rain":
        return "RAIN";
      case "sleet":
        return "SLEET";
      case "snow":
        return "SNOW";
      case "wind":
        return "WIND";
      default:
        return "PARTLY_CLOUDY_DAY";
    }
  };

  return (
    <div style={styles.container}>
      <h1>Weather Search</h1>

      <form onSubmit={fetchWeather} style={styles.form}>
        <input
          type="search"
          placeholder="Enter city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Search
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      {weather && (
        <div style={styles.weatherBox}>
          <h2>
            {weather.city}, {weather.country}
          </h2>

          <p>
            <strong>Temperature:</strong>{" "}
            {Math.round(weather.temperature.current)}°C
          </p>
          <p>
            <strong>Description:</strong> {weather.condition.description}
          </p>
          <p>
            <strong>Humidity:</strong> {weather.humidity}%
          </p>
          <p>
            <strong>Wind:</strong> {Math.round(weather.wind.speed)} km/h
          </p>

          <ReactAnimatedWeather
            icon={getIcon(weather.condition.icon)}
            color="goldenrod"
            size={64}
            animate={true}
          />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    textAlign: "center",
    padding: "2rem",
    background: "#f2f2f2",
    minHeight: "100vh",
  },
  form: {
    marginBottom: "1rem",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    width: "250px",
    marginRight: "10px",
  },
  button: {
    padding: "10px 15px",
    fontSize: "16px",
  },
  error: {
    color: "red",
  },
  weatherBox: {
    marginTop: "1rem",
    padding: "1.5rem",
    background: "#fff",
    borderRadius: "8px",
    display: "inline-block",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};

export default App;
