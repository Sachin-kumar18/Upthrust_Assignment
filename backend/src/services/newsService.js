const axios = require("axios");
const { config } = require("../config");
const cache = require("../cache");

async function getTopHeadlines(count = 5) {
  const cacheKey = `news:${count}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=${count}&apiKey=${config.NEWS_API_KEY}`;
    
    console.log('Fetching news from:', url.replace(config.NEWS_API_KEY, '[API_KEY_HIDDEN]')); // Debug log
    
    const { data } = await axios.get(url);

    console.log('News API Response:', data); // Debug log

    if (data.status === 'ok' && data.articles && data.articles.length > 0) {
      const headlines = data.articles.map(
        (article, i) => `${i + 1}. ${article.title} (${article.source.name})`
      );
      
      cache.set(cacheKey, headlines);
      return headlines;
    } else {
      console.error('News API returned no articles or error status:', data);
      throw new Error('No articles found or API error');
    }
  } catch (err) {
    console.error("News API error details:", {
      message: err.message,
      response: err.response?.data,
      status: err.response?.status
    });
    
    // Return more specific error messages
    if (err.response?.status === 401) {
      throw new Error('NEWS_API_INVALID_KEY');
    } else if (err.response?.status === 429) {
      throw new Error('NEWS_API_RATE_LIMIT');
    } else {
      throw new Error('NEWS_API_ERROR');
    }
  }
}

module.exports = { getTopHeadlines };
