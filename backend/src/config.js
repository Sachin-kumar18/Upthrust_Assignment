require("dotenv").config();

console.log("API Key:", process.env.NEWS_API_KEY);
console.log("API Key length:", process.env.NEWS_API_KEY?.length);

exports.config = {
  PORT: process.env.PORT || 3000,

  API_KEY: process.env.API_KEY,
  AI_MODEL: process.env.AI_MODEL || "GroqClaude",

  OPENWEATHER_API_KEY: process.env.OPENWEATHER_API_KEY,
  DEFAULT_LOCATION: process.env.DEFAULT_LOCATION || "Delhi",

  NEWS_API_KEY: process.env.NEWS_API_KEY,
  NEWSAPI_COUNTRY: process.env.NEWSAPI_COUNTRY || "IN",

  GITHUB_TOKEN: process.env.GITHUB_TOKEN || "",

  CACHE_TTL: Number(process.env.CACHE_TTL || 60),
};
