async function getWeatherRisk(location) {
  const res = await fetch(`/api/weather?location=${encodeURIComponent(location)}`);
  return res.json();
}
