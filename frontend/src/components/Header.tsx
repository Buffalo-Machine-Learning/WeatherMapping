import { CloudSun } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <CloudSun size={30} />

        <div>
          <h1>WeatherMapping</h1>
          <span>Weather intelligence platform</span>
        </div>
      </div>

      <div className="header-status">
        <span className="status-dot" />
        Demo data
      </div>
    </header>
  );
}