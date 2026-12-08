export async function handler(event) {
  const query = (event.queryStringParameters?.q || '').trim();

  if (!query) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Missing search query parameter (?q=).' }),
    };
  }

  const apiKey = process.env.SERPAPI_KEY || '6ea78fe7d9b3cf7f4712cdea6c5fb8ef6ffcfa9391b4b5968e5466a35841c65f';
  const url = `https://serpapi.com/search.json?engine=google&q=${encodeURIComponent(query)}&num=5&api_key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const results = (data.organic_results || []).slice(0, 5).map((item) => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet || '',
    }));

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ results }),
    };
  } catch {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Failed to fetch search results.' }),
    };
  }
}