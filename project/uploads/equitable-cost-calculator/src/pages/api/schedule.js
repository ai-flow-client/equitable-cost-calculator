import { scheduleConsultation, getAvailableSlots } from '../../lib/calendar';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const slots = await getAvailableSlots();
      return res.status(200).json({ slots });
    } catch (err) {
      console.error('Slots fetch failed:', err);
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    const { name, email, organization, audienceType, requestedTime, notes } = req.body || {};

    if (!name || !email || !audienceType || !requestedTime) {
      return res.status(400).json({ error: 'Missing required fields: name, email, audienceType, requestedTime' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    try {
      const result = await scheduleConsultation({ name, email, organization, audienceType, requestedTime, notes });
      return res.status(200).json({ ok: true, ...result });
    } catch (err) {
      console.error('Booking failed:', err);
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
