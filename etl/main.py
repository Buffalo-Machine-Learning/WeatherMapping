
import os
import logging
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd
import pyodbc
import yaml

from utils.grid import generate_grid
from sources.open_meteo import make_session, get_forecasts
from transforms.weather import transform_forecasts
from loaders.postgres import load_weather


# --------------------------------------------------
# Logging
# --------------------------------------------------

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)

logger = logging.getLogger(__name__)


# --------------------------------------------------
# Configuration
# --------------------------------------------------

def load_config():
    config_path = Path(__file__).resolve().parent / "config.yaml"

    with open(config_path, "r", encoding="utf-8") as file:
        return yaml.safe_load(file)


# --------------------------------------------------
# Database connection
# --------------------------------------------------

def get_connection(config):
    db = config["database"]

    password = os.getenv(
        "WEATHER_DB_PASSWORD",
        db.get("password", "")
    )

    connection_string = (
        f"DRIVER={{{db['driver']}}};"
        f"SERVER={db['host']};"
        f"PORT={db['port']};"
        f"DATABASE={db['database']};"
        f"UID={db['username']};"
        f"PWD={password};"
    )

    return pyodbc.connect(
        connection_string,
        autocommit=False
    )


# --------------------------------------------------
# Seed location table
# --------------------------------------------------

def seed_locations(conn, grid: pd.DataFrame):
    logger.info("Seeding weather locations...")

    sql = """
        INSERT INTO weather.location (
            latitude,
            longitude,
            geom
        )
        VALUES (
            ?,
            ?,
            ST_SetSRID(ST_MakePoint(?, ?), 4326)
        )
        ON CONFLICT (latitude, longitude)
        DO NOTHING
    """

    cursor = conn.cursor()

    try:
        records = [
            (float(lat), float(lon), float(lon), float(lat))
            for lat, lon in grid[
                ["latitude", "longitude"]
            ].itertuples(index=False, name=None)
        ]

        cursor.executemany(sql, records)
        conn.commit()

        logger.info(
            "Location seeding complete: %s candidates",
            len(records)
        )

    except Exception:
        conn.rollback()
        raise

    finally:
        cursor.close()


# --------------------------------------------------
# Ingestion run logging
# --------------------------------------------------

def start_ingestion(conn):
    cursor = conn.cursor()

    try:
        cursor.execute("""
            INSERT INTO weather.ingestion_run (
                status
            )
            VALUES ('RUNNING')
            RETURNING id
        """)

        run_id = cursor.fetchone()[0]
        conn.commit()
        return run_id

    except Exception:
        conn.rollback()
        raise

    finally:
        cursor.close()


def finish_ingestion(
    conn,
    run_id,
    status,
    locations_processed,
    records_loaded,
    error_message=None
):
    cursor = conn.cursor()

    try:
        cursor.execute("""
            UPDATE weather.ingestion_run
            SET
                finished_at = NOW(),
                status = ?,
                locations_processed = ?,
                records_loaded = ?,
                error_message = ?,
                datemodified = NOW()
            WHERE id = ?
        """, (
            status,
            locations_processed,
            records_loaded,
            error_message,
            run_id
        ))

        conn.commit()

    except Exception:
        conn.rollback()
        raise

    finally:
        cursor.close()


# --------------------------------------------------
# Forecast ETL
# --------------------------------------------------

def run_forecast_etl(conn, config, grid):
    batch_size = config["open_meteo"]["batch_size"]

    total_loaded = 0
    locations_processed = 0

    total_batches = (
        len(grid) + batch_size - 1
    ) // batch_size

    run_id = start_ingestion(conn)

    logger.info(
        "Starting forecast ingestion: %s locations, %s batches",
        len(grid),
        total_batches
    )

    try:
        with make_session() as session:

            for batch_number, start in enumerate(
                range(0, len(grid), batch_size),
                start=1
            ):
                batch = grid.iloc[
                    start:start + batch_size
                ]

                coordinates = list(
                    batch[["latitude", "longitude"]]
                    .itertuples(index=False, name=None)
                )

                logger.info(
                    "Processing batch %s/%s (%s locations)",
                    batch_number,
                    total_batches,
                    len(coordinates)
                )

                # Fetch weather
                responses = get_forecasts(
                    coordinates,
                    config,
                    session
                )

                # Transform with pandas
                df = transform_forecasts(
                    responses,
                    coordinates,
                    datetime.now(timezone.utc)
                )

                # Load into PostgreSQL
                loaded = load_weather(conn, df)

                total_loaded += loaded
                locations_processed += len(coordinates)

                logger.info(
                    "Batch %s/%s complete | "
                    "Rows processed: %s | "
                    "Total rows: %s",
                    batch_number,
                    total_batches,
                    loaded,
                    total_loaded
                )

        finish_ingestion(
            conn,
            run_id,
            "SUCCESS",
            locations_processed,
            total_loaded
        )

        return total_loaded

    except Exception as exc:
        logger.exception("Forecast ingestion failed")

        finish_ingestion(
            conn,
            run_id,
            "FAILED",
            locations_processed,
            total_loaded,
            str(exc)
        )

        raise


# --------------------------------------------------
# Main
# --------------------------------------------------

def main():
    logger.info("Starting Weather Mapping ETL")

    config = load_config()

    # Generate grid
    grid = generate_grid(config)

    logger.info(
        "Generated %s coordinates",
        len(grid)
    )

    conn = get_connection(config)

    try:
        # Insert coordinates
        seed_locations(conn, grid)

        # Fetch and load forecasts
        total = run_forecast_etl(
            conn,
            config,
            grid
        )

        logger.info(
            "ETL completed successfully. "
            "Total forecast rows processed: %s",
            total
        )

    finally:
        conn.close()


if __name__ == "__main__":
    main()
