import { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
  Popup,
  useMap
} from "react-leaflet";

import {
  weatherLayers,
  getWeatherColor
} from "../utils/weatherLayers";

import "leaflet/dist/leaflet.css";

function MapController({ location }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(
      [location.latitude, location.longitude],
      8,
      { duration: 1.5 }
    );
  }, [location, map]);

  return null;
}

export default function WeatherMap({
  data,
  selectedLocation,
  selectedLayer,
  onLocationSelect
}) {
  const layer = weatherLayers[selectedLayer];

  return (
    <MapContainer
      center={[42.5, -78.5]}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapController location={selectedLocation} />

      {data.map((point) => {
        const value = point[selectedLayer];
        const color = getWeatherColor(value, selectedLayer);

        return (
          <CircleMarker
            key={point.id}
            center={[point.latitude, point.longitude]}
            radius={point.id === selectedLocation.id ? 16 : 12}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: color,
              fillOpacity: 0.9
            }}
            eventHandlers={{
              click: () => onLocationSelect(point)
            }}
          >
            <Tooltip permanent direction="top">
              {value} {layer.unit}
            </Tooltip>

            <Popup>
              <strong>{point.name}</strong>

              <p>
                {layer.label}: {value} {layer.unit}
              </p>

              <p>
                Forecast: +{point.forecast_hour} hours
              </p>

              <p>
                Coordinates: {point.latitude}, {point.longitude}
              </p>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}