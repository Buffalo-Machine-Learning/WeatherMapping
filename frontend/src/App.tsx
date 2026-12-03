import { useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import WeatherMap from "./components/WeatherMap";
import Timeline from "./components/Timeline";

import { locations, weatherData } from "./data/mockWeather";
import { weatherLayers } from "./utils/weatherLayers";

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState(
    locations[0]
  );

  const [selectedLayer, setSelectedLayer] = useState(
    "temperature_2m"
  );

  const [forecastHour, setForecastHour] = useState(0);

  const filteredData = weatherData.filter(
    (point) => point.forecast_hour === forecastHour
  );

  const selectedWeather = filteredData.find(
    (point) => point.id === selectedLocation.id
  );

  const layer = weatherLayers[selectedLayer];

  return (
    <div className="app">
      <Header />

      <div className="workspace">
        <Sidebar
          locations={locations}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedLayer={selectedLayer}
          setSelectedLayer={setSelectedLayer}
        />

        <main className="main-content">
          <div className="map-header">
            <div>
              <h2>{layer.label}</h2>
              <p>Hourly weather forecast</p>
            </div>

            <div className="weather-summary">
              <span>{selectedLocation.name}</span>
              <strong>
                {selectedWeather?.[selectedLayer] ?? "—"} {layer.unit}
              </strong>
            </div>
          </div>

          <div className="map-container">
            <WeatherMap
              data={filteredData}
              selectedLocation={selectedLocation}
              selectedLayer={selectedLayer}
              onLocationSelect={(point) => {
                setSelectedLocation(
                  locations.find((loc) => loc.id === point.id)
                );
              }}
            />

            <div className="map-legend">
              <strong>{layer.label}</strong>
              <div className="legend-gradient" />
              <div className="legend-labels">
                <span>{layer.range[0]} {layer.unit}</span>
                <span>{layer.range[1]} {layer.unit}</span>
              </div>
            </div>
          </div>

          <Timeline
            forecastHour={forecastHour}
            setForecastHour={setForecastHour}
          />
        </main>
      </div>
    </div>
  );
}