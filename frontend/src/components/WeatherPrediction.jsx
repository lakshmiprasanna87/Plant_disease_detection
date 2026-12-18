
import React, { useState, useEffect, useCallback } from "react";
import "./WeatherPrediction.css";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

function WeatherPrediction() {
  const [state, setState] = useState("Andhra Pradesh");
  const [district, setDistrict] = useState("");
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [activeLocation, setActiveLocation] = useState(null);
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchWeatherFor = useCallback(async (location, showLoader = true) => {
    if (showLoader) setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:5000/api/weather", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latitude: location.latitude,
          longitude: location.longitude
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to fetch weather.");
      }

      setWeather(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || "Unable to connect to weather service.");
    } finally {
      if (showLoader) setLoading(false);
    }
  }, []);

  // Search for an Indian district
  const searchDistrict = async () => {
    if (!district.trim()) {
      setError("Please enter a district name.");
      return;
    }

    setSearching(true);
    setError("");
    setPlaces([]);
    setSelectedPlace(null);
    setWeather(null);
    setActiveLocation(null);
    setLastUpdated(null);

    try {
      const query = encodeURIComponent(`${district.trim()}, ${state}`);

      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=10&language=en&countryCode=IN`
      );

      if (!response.ok) {
        throw new Error("District search failed.");
      }

      const data = await response.json();

      const results = (data.results || []).filter(
        place => place.country_code === "IN"
      );

      if (!results.length) {
        throw new Error("District not found. Check the spelling.");
      }

      const matching = results.filter(
        place => place.admin1?.toLowerCase() === state.toLowerCase()
      );

      const finalResults = matching.length ? matching : results;

      setPlaces(finalResults);

      if (finalResults.length === 1) {
        setSelectedPlace(finalResults[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  // Get current location using browser GPS
  const useCurrentLocation = () => {
    setError("");
    setWeather(null);
    setLastUpdated(null);

    if (!navigator.geolocation) {
      setError("Your browser does not support location access.");
      return;
    }

    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      async position => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          name: "Your Current Location"
        };

        setActiveLocation(location);
        setSelectedPlace(null);
        setPlaces([]);
        setLocating(false);

        await fetchWeatherFor(location);
      },
      err => {
        setLocating(false);

        if (err.code === 1) {
          setError("Location permission denied. Please allow location access in your browser.");
        } else if (err.code === 2) {
          setError("Your current location could not be detected.");
        } else {
          setError("Location request timed out. Please try again.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }
    );
  };

  // Check weather for manually selected district
  const getDistrictWeather = async () => {
    if (!selectedPlace) {
      setError("Please search and select a district first.");
      return;
    }

    const location = {
      latitude: selectedPlace.latitude,
      longitude: selectedPlace.longitude,
      name: `${selectedPlace.name}, ${selectedPlace.admin1 || state}`
    };

    setActiveLocation(location);
    await fetchWeatherFor(location);
  };

  // Automatically refresh weather every 10 minutes
  useEffect(() => {
    if (!activeLocation) return;

    const interval = setInterval(() => {
      fetchWeatherFor(activeLocation, false);
    }, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, [activeLocation, fetchWeatherFor]);

  const weatherDetails = weather?.weather || {};
  const disease = weather?.disease_prediction || {};
  const reasons = disease.reasons || [];
  const suggestions = disease.suggestions || [];

  const riskClass = (disease.risk || "").toLowerCase();

  const locationName = activeLocation?.name || "Choose your location";

  const formattedTime = lastUpdated
    ? lastUpdated.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    : "";

  return (
    <section className="weather-prediction">

      <div className="weather-hero">
        <div className="weather-hero-content">
          <span className="section-tag">
            <span className="live-dot"></span>
            SMART FARMING WEATHER
          </span>

          <h2>Weather & Plant Health</h2>

          <p>
            Monitor local weather conditions and understand
            how they may affect your plants.
          </p>
        </div>

        <div className="weather-hero-icon">🌿</div>
      </div>

      <div className="weather-location-panel">
        <div className="panel-heading">
          <div>
            <span className="panel-eyebrow">LOCATION SETTINGS</span>
            <h3>Where are your plants growing?</h3>
          </div>
          <span className="location-icon">📍</span>
        </div>

        <button
          type="button"
          className="gps-button"
          onClick={useCurrentLocation}
          disabled={locating || loading}
        >
          <span>{locating ? "⏳" : "📍"}</span>
          {locating ? "Detecting your location..." : "Use My Current Location"}
        </button>

        <div className="location-divider">
          <span>OR SELECT MANUALLY</span>
        </div>

        <div className="location-fields">
          <div className="location-field">
            <label htmlFor="state-select">State / Union Territory</label>
            <select
              id="state-select"
              value={state}
              onChange={e => {
                setState(e.target.value);
                setDistrict("");
                setPlaces([]);
                setSelectedPlace(null);
                setWeather(null);
                setActiveLocation(null);
                setLastUpdated(null);
                setError("");
              }}
            >
              {INDIAN_STATES.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="location-field">
            <label htmlFor="district-input">District name</label>
            <input
              id="district-input"
              type="text"
              placeholder="Example: Guntur, Nalgonda..."
              value={district}
              onChange={e => {
                setDistrict(e.target.value);
                setPlaces([]);
                setSelectedPlace(null);
                setWeather(null);
                setActiveLocation(null);
                setLastUpdated(null);
                setError("");
              }}
              onKeyDown={e => {
                if (e.key === "Enter") searchDistrict();
              }}
            />
          </div>
        </div>

        <button
          type="button"
          className="search-button"
          onClick={searchDistrict}
          disabled={searching}
        >
          {searching ? "Searching..." : "Find District →"}
        </button>

        {places.length > 0 && (
          <div className="district-results">
            <label htmlFor="district-results">Choose matching location</label>
            <select
              id="district-results"
              value={selectedPlace ? String(selectedPlace.id) : ""}
              onChange={e => {
                const place = places.find(
                  item => String(item.id) === e.target.value
                );
                setSelectedPlace(place || null);
                setWeather(null);
                setActiveLocation(null);
                setLastUpdated(null);
                setError("");
              }}
            >
              <option value="">Select a location</option>
              {places.map((place, index) => (
                <option key={`${place.id}-${index}`} value={String(place.id)}>
                  {place.name}{place.admin1 ? `, ${place.admin1}` : ""}
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedPlace && (
          <div className="selected-location">
            <span>✓</span>
            Selected: {selectedPlace.name}, {selectedPlace.admin1 || state}
          </div>
        )}

        <button
          type="button"
          className="search-button weather-submit"
          onClick={getDistrictWeather}
          disabled={loading || !selectedPlace}
        >
          {loading ? "Getting Weather..." : "Check District Weather →"}
        </button>
      </div>

      {error && (
        <div className="weather-error">
          <span>⚠️</span> {error}
        </div>
      )}

      {loading && (
        <div className="weather-loading">
          <span className="loading-spinner"></span>
          <p>Getting the latest weather information...</p>
        </div>
      )}

      {weather && (
        <div className="weather-dashboard">

          <div className="dashboard-heading">
            <div>
              <span className="panel-eyebrow">CURRENT CONDITIONS</span>
              <h3>Weather Overview</h3>
              <p>📍 {locationName}</p>
            </div>

            <button
              type="button"
              className="refresh-button"
              onClick={() => fetchWeatherFor(activeLocation)}
              disabled={loading}
            >
              ↻ Refresh
            </button>
          </div>

          <div className="weather-update-info">
            <span className="live-dot"></span>
            Live weather monitoring
            {formattedTime && <span> · Updated at {formattedTime}</span>}
          </div>

          <div className="weather-metrics">

            <div className="metric-card temperature-card">
              <div className="metric-top">
                <span className="metric-icon">🌡️</span>
                <span className="metric-label">TEMPERATURE</span>
              </div>
              <strong>{weatherDetails.temperature ?? "--"}°C</strong>
              <p>Current air temperature</p>
            </div>

            <div className="metric-card">
              <div className="metric-top">
                <span className="metric-icon">💧</span>
                <span className="metric-label">HUMIDITY</span>
              </div>
              <strong>{weatherDetails.humidity ?? "--"}%</strong>
              <p>Air moisture level</p>
            </div>

            <div className="metric-card">
              <div className="metric-top">
                <span className="metric-icon">🌧️</span>
                <span className="metric-label">RAINFALL</span>
              </div>
              <strong>{weatherDetails.rainfall ?? "--"} mm</strong>
              <p>Current precipitation</p>
            </div>

            <div className="metric-card">
              <div className="metric-top">
                <span className="metric-icon">💨</span>
                <span className="metric-label">WIND SPEED</span>
              </div>
              <strong>{weatherDetails.wind_speed ?? "--"} km/h</strong>
              <p>Current wind speed</p>
            </div>

          </div>

          <div className="weather-insights">

            <div className="insight-card disease-card">
              <div className="insight-heading">
                <span className="insight-icon">🛡️</span>
                <div>
                  <span className="panel-eyebrow">PLANT PROTECTION</span>
                  <h3>Disease Risk Assessment</h3>
                </div>
              </div>

              <div className={`risk-status ${riskClass}`}>
                {disease.risk || "Unavailable"}
              </div>

              <p className="insight-description">
                Estimated plant disease risk based on current weather conditions.
              </p>

              {reasons.length > 0 ? (
                <ul className="insight-list">
                  {reasons.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))}
                </ul>
              ) : (
                <p>No risk details available.</p>
              )}
            </div>

            <div className="insight-card suggestions-card">
              <div className="insight-heading">
                <span className="insight-icon">🌱</span>
                <div>
                  <span className="panel-eyebrow">SMART PLANT CARE</span>
                  <h3>Care Suggestions</h3>
                </div>
              </div>

              {suggestions.length > 0 ? (
                <ul className="suggestion-list">
                  {suggestions.map((item, index) => (
                    <li key={index}>
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No suggestions available.</p>
              )}
            </div>

          </div>

          <div className="weather-footer">
            <span>🌿 Helping you grow healthier plants</span>
            <span>Weather data by Open-Meteo</span>
          </div>

        </div>
      )}

      {!weather && !loading && !error && (
        <div className="weather-empty">
          <span>🌤️</span>
          <h3>Your local weather dashboard</h3>
          <p>Use GPS or select a district to view weather and plant health insights.</p>
        </div>
      )}

    </section>
  );
}

export default WeatherPrediction;
