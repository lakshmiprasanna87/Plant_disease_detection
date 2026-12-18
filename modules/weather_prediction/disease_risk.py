def calculate_disease_risk(weather_data: dict) -> dict:
    humidity = weather_data.get("humidity", 50)
    risk = "High" if humidity > 80 else "Moderate" if humidity > 60 else "Low"
    return {"risk_level": risk, "humidity": humidity}
