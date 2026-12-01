import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
  Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const weatherData = [
  { id: 1, latitude: 42.8864, longitude: -78.8784, temperature: 34 },
  { id: 2, latitude: 43.1566, longitude: -77.6088, temperature: 30 },
  { id: 3, latitude: 43.0481, longitude: -76.1474, temperature: 29 },
  { id: 4, latitude: 41.4993, longitude: -81.6944, temperature: 38 },
  { id: 5, latitude: 40.4406, longitude: -79.9959, temperature: 42 }
];

function getTemperatureColor(temperature) {
  if (temperature <= 32) return "#2563eb";
  if (temperature <= 50) return "#06b6d4";
  if (temperature <= 65) return "#22c55e";
  if (temperature <= 80) return "#eab308";
  if (temperature <= 95) return "#f97316";
  return "#dc2626";
}

export default function WeatherMap() {
  return (
    <MapContainer
      center={[42.5, -78.5]}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {weatherData.map((point) => (
        <CircleMarker
          key={point.id}
          center={[point.latitude, point.longitude]}
          radius={12}
          pathOptions={{
            color: getTemperatureColor(point.temperature),
            fillColor: getTemperatureColor(point.temperature),
            fillOpacity: 0.8
          }}
        >
          <Tooltip permanent direction="top">
            {point.temperature}°F
          </Tooltip>

          <Popup>
            <strong>Weather Observation</strong>
            <p>Latitude: {point.latitude}</p>
            <p>Longitude: {point.longitude}</p>
            <p>Temperature: {point.temperature}°F</p>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}