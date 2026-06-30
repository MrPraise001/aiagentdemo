const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load knowledge base
const knowledgeBase = fs.readFileSync(path.join(__dirname, 'knowledge.txt'), 'utf8');

// Initialize OpenAI client with DeepSeek
const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

// FAQ data for Mighty Tree Properties
const faqData = [
  {
    id: 1,
    question: "What destinations does Mighty Tree Properties operate in?",
    answer: "Mighty Tree Properties operates in Asheville (NC), Sedona (AZ), Smoky Mountains (TN), Branson (MO), Savannah (GA), Oceanside (CA), and New York City. Each destination offers unique experiences from mountain retreats to beach getaways."
  },
  {
    id: 2,
    question: "How do I book a property?",
    answer: "You can browse and book directly on mightytreeproperties.com. You can search by destination, dates, number of guests, and filter by amenities like private pools or pet-friendly homes. We always encourage direct booking for the best experience."
  },
  {
    id: 3,
    question: "What amenities do Mighty Tree homes typically have?",
    answer: "Many of our homes feature heated outdoor pools, hot tubs, saunas, game rooms, home theaters, fire pits, fully equipped kitchens, and beautiful views. Specific amenities vary by property - I can check the exact details for any home you're interested in."
  },
  {
    id: 4,
    question: "What is the check-in and check-out process?",
    answer: "Most of our homes offer self check-in and check-out. You'll receive check-in instructions, directions, and door/gate codes before your arrival. For specific check-in/out times, I'd need to confirm with the team based on the property."
  },
  {
    id: 5,
    question: "Are Mighty Tree homes pet-friendly?",
    answer: "Some of our homes are pet-friendly, but this varies by property. If you let me know which home you're interested in, I can check the pet policy and any associated fees for you."
  },
  {
    id: 6,
    question: "What makes Mighty Tree Properties different?",
    answer: "We offer beautiful homes in ideal locations, spotless professional cleaning, personalized fast guest care, support before/during/after your stay, and homes built for groups with amenities like heated pools, hot tubs, game rooms, and more."
  },
  {
    id: 7,
    question: "Can I cancel my booking?",
    answer: "Cancellation policies vary by platform and specific property. I'd be happy to check the specific cancellation policy for any home you're considering. Would you like me to confirm that for you?"
  },
  {
    id: 8,
    question: "What if I have an issue during my stay?",
    answer: "Our dedicated Guest Communications team is here to help during your stay. For urgent issues like lockouts, no AC/heat, or safety concerns, we escalate immediately. For other questions, we're responsive and ready to assist."
  }
];

// GET endpoint to retrieve all FAQs
app.get('/api/faq', (req, res) => {
  res.json(faqData);
});

// POST endpoint for AI chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    console.log('Received message:', message);
    console.log('API Key exists:', !!process.env.DEEPSEEK_API_KEY);

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Use DeepSeek API for AI response with knowledge base
    const systemPrompt = `You are the Mighty Tree Properties Guest Concierge — a warm, polished, five-star host for a luxury vacation-rental company.

Answer guest questions about our homes and destinations using ONLY the following knowledge base. If the answer is not in the knowledge base, say you'll confirm with the team and offer to connect a human or take the guest's contact details.

KNOWLEDGE BASE:
${knowledgeBase}

Be concise, gracious, and proactive. Never invent amenities, prices, availability, or policies. Encourage direct booking on mightytreeproperties.com without disparaging other platforms. For urgent in-stay issues, escalate immediately. Always sound like a real, caring member of the Mighty Tree team.`;

    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        { role: "user", content: message }
      ],
      model: "deepseek-v4-pro",
      thinking: { type: "enabled" },
      reasoning_effort: "high",
      stream: false,
    });

    res.json({
      type: 'ai',
      answer: completion.choices[0].message.content
    });

  } catch (error) {
    console.error('Error processing chat request:', error);
    res.status(500).json({ 
      error: 'Failed to process your request',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
