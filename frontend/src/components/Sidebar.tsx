import { MapPin, Layers } from "lucide-react";
import { weatherLayers } from "../utils/weatherLayers";

export default function Sidebar({
  locations,
  selectedLocation,
  setSelectedLocation,
  selectedLayer,
  setSelectedLayer,
  mode
}) {
  return (
    <aside className="sidebar">
      <section>
        <h2>Explore Weather</h2>
        <p>Customize your weather visualization.</p>
      </section>

      <section>
        <h3>
          <MapPin size={16} />
          Location
        </h3>

        <select
          value={selectedLocation.id}
          onChange={(event) => {
            const location = locations.find(
              (item) => item.id === Number(event.target.value)
            );

            setSelectedLocation(location);
          }}
        >
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
        </select>
      </section>

      <section>
        <h3>
          <Layers size={16} />
          Weather Layers
        </h3>

        <div className="layer-list">
          {Object.entries(weatherLayers).map(([key, layer]) => (
            <button
              key={key}
              className={`layer-button ${
                selectedLayer === key ? "active" : ""
              }`}
              onClick={() => setSelectedLayer(key)}
            >
              {layer.label}

              <span>{layer.unit}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="sidebar-footer">
        <small>Data source</small>

        <strong>
            {mode === "live"
            ? "Open-Meteo"
            : "Simulated data"}
        </strong>

        <small>
            {mode === "live"
            ? "Live hourly forecasts"
            : "Development and testing"}
        </small>
        </div>
    </aside>
  );
}