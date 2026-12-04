import { useState, useEffect } from "react";

import {
  checkApiHealth,
  getLocations,
  getWeatherData
} from "../services/weatherApi";

import {
  locations as mockLocations,
  weatherData as mockWeatherData
} from "../data/mockWeather";

const RETRY_INTERVAL = 30000;

export default function useWeatherData() {
  const [data, setData] = useState({
    locations: mockLocations,
    weatherData: mockWeatherData,
    mode: "connecting",
    error: null
  });

  useEffect(() => {
    let active = true;
    let retryTimer;

    async function loadData() {
      try {
        const available = await checkApiHealth();

        if (!available) {
          throw new Error("Weather API is unavailable");
        }

        const [locations, weatherData] = await Promise.all([
          getLocations(),
          getWeatherData()
        ]);

        if (
          !Array.isArray(locations) ||
          !Array.isArray(weatherData)
        ) {
          throw new Error("Invalid API response");
        }

        if (active) {
          setData({
            locations,
            weatherData,
            mode: "live",
            error: null
          });
        }
      } catch (error) {
        if (active) {
          setData({
            locations: mockLocations,
            weatherData: mockWeatherData,
            mode: "fake",
            error: error.message
          });
        }
      } finally {
        if (active) {
          retryTimer = setTimeout(
            loadData,
            RETRY_INTERVAL
          );
        }
      }
    }

    loadData();

    return () => {
      active = false;
      clearTimeout(retryTimer);
    };
  }, []);

  return {
    ...data,
    isFakeMode: data.mode === "fake",
    isConnecting: data.mode === "connecting",
    isLiveMode: data.mode === "live"
  };
}