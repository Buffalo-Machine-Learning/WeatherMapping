CREATE TABLE IF NOT EXISTS weather.location (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    geom geometry(Point, 4326) NOT NULL,
    datein TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    datemodified TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (latitude, longitude)
);

CREATE INDEX IF NOT EXISTS idx_weather_location_geom
ON weather.location USING GIST (geom);