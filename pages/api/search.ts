import { searchBagsOnEbay } from '../../utils/searchUtils';

export default async function handler(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing query' });

  try {
    const results = await searchBagsOnEbay(q);
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search eBay' });
  }
}
