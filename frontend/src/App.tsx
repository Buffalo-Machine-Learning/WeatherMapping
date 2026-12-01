import WeatherMap from "./components/WeatherMap";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>WeatherMapping</h1>
      </header>

      <main className="map-container">
        <WeatherMap />
      </main>
    </div>
  );
}