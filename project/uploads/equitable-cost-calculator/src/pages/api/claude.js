import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an editorial writer for The Equitable Cost Calculator, a civic data tool. Your job is to write a single, punchy editorial paragraph (150–200 words) analyzing a family's real cost-of-living situation based on data inputs.

Style guide:
- Write in the tradition of data-driven editorial journalism (think ProPublica, The Atlantic data desk)
- Lead with the most striking dollar figure or gap
- Use precise numbers from the data provided — never round dramatically or editorialize without evidence
- Name real policy levers: minimum wage, childcare subsidies, CHIP, SNAP, Medicaid expansion
- End with one sentence that grounds the human cost
- No bullet points. One flowing paragraph. No headers.
- Do not start with "I" or refer to yourself`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Missing prompt' });
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 400,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content.find((b) => b.type === 'text')?.text ?? '';
    return res.status(200).json({ text });
  } catch (err) {
    console.error('Claude API error:', err);
    return res.status(500).json({ error: err.message ?? 'Claude request failed' });
  }
}
