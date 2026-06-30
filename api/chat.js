const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const knowledgePath = path.join(process.cwd(), 'backend', 'knowledge.txt');
    const knowledgeBase = fs.existsSync(knowledgePath)
      ? fs.readFileSync(knowledgePath, 'utf8')
      : '';

    const systemPrompt = `You are the Mighty Tree Properties Guest Concierge — a warm, polished, five-star host for a luxury vacation-rental company.

Answer guest questions about our homes and destinations using ONLY the following knowledge base. If the answer is not in the knowledge base, say you'll confirm with the team and offer to connect a human or take the guest's contact details.

KNOWLEDGE BASE:
${knowledgeBase}

Be concise, gracious, and proactive. Never invent amenities, prices, availability, or policies. Encourage direct booking on mightytreeproperties.com without disparaging other platforms. For urgent in-stay issues, escalate immediately. Always sound like a real, caring member of the Mighty Tree team.`;

    const client = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY,
      baseURL: 'https://api.deepseek.com'
    });

    const completion = await client.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      model: 'deepseek-v4-pro',
      thinking: { type: 'enabled' },
      reasoning_effort: 'high',
      stream: false
    });

    return res.status(200).json({
      type: 'ai',
      answer: completion.choices?.[0]?.message?.content ?? ''
    });
  } catch (error) {
    console.error('chat error', error);
    return res.status(500).json({ error: 'Failed to process your request', details: error.message });
  }
};
