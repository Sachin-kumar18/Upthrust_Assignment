const client = require("../utils/axiosClient");
const { config } = require("../config");
const cache = require("../cache");

async function getWeatherSummary(location) {
  const cacheKey = `weather:${location.toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const url = "https://api.openweathermap.org/data/2.5/weather";
  const resp = await client.get(url, {
    params: { q: location, appid: config.OPENWEATHER_API_KEY, units: "metric" },
  });

  const data = resp.data;
  const summary = `${data.weather?.[0]?.description} in ${data.name}, ${Math.round(
    data.main?.temp
  )}°C`;

  cache.set(cacheKey, summary);
  return summary;
}

exports.getWeatherSummary = getWeatherSummary;
