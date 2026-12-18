def fetch_weather(location: str, api_key: str = "") -> dict:
    return {
        "location": location,
        "temperature_c": 28.0,
        "humidity": 65,
        "condition": "Partly Cloudy",
    }
