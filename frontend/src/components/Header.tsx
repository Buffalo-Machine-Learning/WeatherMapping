import { CloudSun } from "lucide-react";

export default function Header({ mode }) {
  const statusLabels = {
    connecting: "Connecting",
    fake: "Fake mode",
    live: "Live mode"
  };

  return (
    <header className="header">
      <div className="brand">
        <CloudSun size={30} />

        <div>
          <h1>WeatherMapping</h1>
          <span>Weather intelligence platform</span>
        </div>
      </div>

      <div className={`header-status ${mode}`}>
        <span className="status-dot" />
        {statusLabels[mode]}
      </div>
    </header>
  );
}