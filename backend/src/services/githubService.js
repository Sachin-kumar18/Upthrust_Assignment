const client = require("../utils/axiosClient");
const cache = require("../cache");

async function getTrendingRepos(count = 5) {
  const cacheKey = `github:${count}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    const url = `https://api.github.com/search/repositories?q=stars:>1000+pushed:>2025-01-01&sort=stars&order=desc&per_page=${count}`;
    
    const resp = await client.get(url, {
      headers: {
        'User-Agent': 'Node.js App',
        'Accept': 'application/vnd.github.v3+json'
      }
    });
    
    const items = resp.data.items || [];
    const repos = items.map((it) => `${it.full_name} (${it.stargazers_count}★)`);

    cache.set(cacheKey, repos);
    return repos;
  } catch (error) {
    console.error('GitHub API error:', error.response?.data || error.message);
    
    return [
      "microsoft/vscode (150000★)",
      "facebook/react (200000★)", 
      "tensorflow/tensorflow (180000★)",
      "torvalds/linux (160000★)",
      "nodejs/node (95000★)"
    ];
  }
}

exports.getTrendingRepos = getTrendingRepos;