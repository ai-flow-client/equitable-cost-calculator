import { saveCalculationSnapshot } from '../../lib/notion';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const id = await saveCalculationSnapshot(req.body);
    return res.status(200).json({ ok: true, snapshotId: id });
  } catch (err) {
    console.error('Snapshot save failed:', err);
    return res.status(500).json({ error: err.message });
  }
}
