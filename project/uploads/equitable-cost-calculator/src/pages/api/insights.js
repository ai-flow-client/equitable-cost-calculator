import { fetchInsightsData } from '../../lib/notion';

let cache = { data: null, timestamp: 0 };
const CACHE_TTL = 5 * 60 * 1000;

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const now = Date.now();
  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return res.status(200).json({ data: cache.data, cached: true });
  }

  try {
    const data = await fetchInsightsData();
    cache = { data, timestamp: now };
    return res.status(200).json({ data, cached: false });
  } catch (err) {
    console.error('Notion fetch failed:', err);
    if (cache.data) {
      return res.status(200).json({ data: cache.data, cached: true, stale: true });
    }
    return res.status(500).json({ error: err.message });
  }
}
