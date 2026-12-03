export const locations = [
  { id: 1, name: "Buffalo", latitude: 42.8864, longitude: -78.8784 },
  { id: 2, name: "Rochester", latitude: 43.1566, longitude: -77.6088 },
  { id: 3, name: "Syracuse", latitude: 43.0481, longitude: -76.1474 },
  { id: 4, name: "Cleveland", latitude: 41.4993, longitude: -81.6944 },
  { id: 5, name: "Pittsburgh", latitude: 40.4406, longitude: -79.9959 }
];

export const weatherData = locations.flatMap((location) =>
  Array.from({ length: 48 }, (_, hour) => ({
    ...location,
    forecast_hour: hour,
    temperature_2m: Math.round(
      30 + location.id * 3 + 5 * Math.sin(hour / 4)
    ),
    precipitation: Number(
      (Math.abs(Math.sin(hour / 5 + location.id)) * 2).toFixed(2)
    ),
    wind_speed_10m: 8 + location.id * 3 + hour % 5,
    wind_direction_10m: (hour * 15 + location.id * 45) % 360,
    relative_humidity_2m: 60 + location.id * 5,
    cloud_cover: 40 + location.id * 10,
    pressure_msl: 1010 + location.id,
    dew_point_2m: 20 + location.id * 2
  }))
);