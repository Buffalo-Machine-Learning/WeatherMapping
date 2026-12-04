import {
  AlertTriangle,
  LoaderCircle
} from "lucide-react";

export default function ApiStatus({ mode }) {
  if (mode === "live") {
    return null;
  }

  if (mode === "connecting") {
    return (
      <div className="api-banner connecting">
        <LoaderCircle size={18} className="spinner" />

        <span>Connecting to weather API...</span>
      </div>
    );
  }

  return (
    <div className="api-banner fake">
      <AlertTriangle size={20} />

      <div>
        <strong>
          API not available, running in fake mode
        </strong>

        <p>
          Displaying simulated weather data.
          Automatically retrying connection.
        </p>
      </div>
    </div>
  );
}