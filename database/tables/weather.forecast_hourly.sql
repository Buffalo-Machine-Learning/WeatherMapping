CREATE TABLE IF NOT EXISTS weather.forecast_hourly (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    location_id BIGINT NOT NULL,
    valid_time TIMESTAMPTZ NOT NULL,
    temperature_2m DOUBLE PRECISION,
    dew_point_2m DOUBLE PRECISION,
    relative_humidity_2m DOUBLE PRECISION,
    precipitation DOUBLE PRECISION,
    pressure_msl DOUBLE PRECISION,
    wind_speed_10m DOUBLE PRECISION,
    wind_direction_10m DOUBLE PRECISION,
    cloud_cover DOUBLE PRECISION,
    retrieved_at TIMESTAMPTZ NOT NULL,
    datein TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    datemodified TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (location_id, valid_time)
);

CREATE INDEX IF NOT EXISTS idx_forecast_valid_time
ON weather.forecast_hourly (valid_time);