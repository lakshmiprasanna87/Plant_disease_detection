from modules.weather_prediction.disease_risk import calculate_disease_risk


def test_calculate_disease_risk():
    result = calculate_disease_risk({"humidity": 85})
    assert result["risk_level"] == "High"
