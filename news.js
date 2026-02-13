const fetch = require('node-fetch');

/**
 * Fetch the latest technology news from NewsData.io
 * Returns up to 10 articles from the last 24 hours.
 */
async function fetchNews() {
  const apiKey = process.env.NEWSDATA_API_KEY;

  if (!apiKey) {
    throw new Error('NEWSDATA_API_KEY is not set in your environment variables.');
  }

  const url = `https://newsdata.io/api/1/latest?apikey=${apiKey}&category=technology&language=en`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'success') {
      console.error('NewsData API error:', data);
      return [];
    }

    const now = Date.now();
    const twentyFourHoursAgo = now - 24 * 60 * 60 * 1000;

    const articles = (data.results || [])
      .filter((article) => {
        const pubDate = new Date(article.pubDate).getTime();
        return pubDate >= twentyFourHoursAgo;
      })
      .slice(0, 10)
      .map((article) => ({
        title: article.title || 'Untitled',
        description: article.description
          ? article.description.substring(0, 200)
          : 'No description available.',
        url: article.link || '#',
        source: article.source_name || article.source_id || 'Unknown',
        publishedAt: article.pubDate || 'Unknown date',
      }));

    return articles;
  } catch (error) {
    console.error('Error fetching news:', error.message);
    return [];
  }
}

module.exports = { fetchNews };
