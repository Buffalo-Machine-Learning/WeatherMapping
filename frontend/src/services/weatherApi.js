const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000/api";

async function request(endpoint) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      signal: controller.signal,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkApiHealth() {
  try {
    const response = await request("/health");
    return response.status === "ok";
  } catch {
    return false;
  }
}

export async function getLocations() {
  return request("/locations");
}

export async function getWeatherData() {
  return request("/weather/forecast");
}