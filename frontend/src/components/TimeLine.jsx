import { Clock, ChevronLeft, ChevronRight } from "lucide-react";

export default function Timeline({
  forecastHour,
  setForecastHour
}) {
  return (
    <footer className="timeline">
      <div className="timeline-header">
        <h3>
          <Clock size={18} />
          Forecast Timeline
        </h3>

        <strong>
          {forecastHour === 0
            ? "Initial forecast"
            : `+${forecastHour} hours`}
        </strong>
      </div>

      <div className="timeline-controls">
        <button
          aria-label="Previous forecast hour"
          disabled={forecastHour === 0}
          onClick={() =>
            setForecastHour(Math.max(0, forecastHour - 1))
          }
        >
          <ChevronLeft />
        </button>

        <div className="timeline-slider">
          <input
            aria-label="Forecast hour"
            type="range"
            min="0"
            max="47"
            step="1"
            value={forecastHour}
            onChange={(event) =>
              setForecastHour(Number(event.target.value))
            }
          />

          <div className="timeline-labels">
            <span>0h</span>
            <span>12h</span>
            <span>24h</span>
            <span>36h</span>
            <span>47h</span>
          </div>
        </div>

        <button
          aria-label="Next forecast hour"
          disabled={forecastHour === 47}
          onClick={() =>
            setForecastHour(Math.min(47, forecastHour + 1))
          }
        >
          <ChevronRight />
        </button>
      </div>
    </footer>
  );
}