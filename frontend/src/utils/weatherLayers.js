export const weatherLayers = {
  temperature_2m: {
    label: "Temperature",
    unit: "°F",
    range: [0, 100]
  },
  precipitation: {
    label: "Precipitation",
    unit: "mm",
    range: [0, 10]
  },
  wind_speed_10m: {
    label: "Wind Speed",
    unit: "mph",
    range: [0, 50]
  },
  wind_direction_10m: {
    label: "Wind Direction",
    unit: "°",
    range: [0, 360]
  },
  relative_humidity_2m: {
    label: "Humidity",
    unit: "%",
    range: [0, 100]
  },
  cloud_cover: {
    label: "Cloud Cover",
    unit: "%",
    range: [0, 100]
  },
  pressure_msl: {
    label: "Pressure",
    unit: "hPa",
    range: [980, 1040]
  },
  dew_point_2m: {
    label: "Dew Point",
    unit: "°F",
    range: [0, 80]
  }
};

export function getWeatherColor(value, layer) {
  const [min, max] = weatherLayers[layer].range;

  const normalized = Math.max(
    0,
    Math.min(1, (value - min) / (max - min))
  );

  const hue = 240 * (1 - normalized);

  return `hsl(${hue}, 80%, 45%)`;
}