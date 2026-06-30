# Real Estate AI Chat Support

A modern AI-powered chat support system for real estate companies, featuring FAQ functionality and intelligent responses powered by DeepSeek API.

## Features

- **AI Chat Interface**: Interactive chat with real estate AI assistant powered by DeepSeek API
- **FAQ Section**: Pre-built frequently asked questions with expandable answers
- **Smart Response System**: Automatically matches user questions to FAQs when applicable
- **Modern UI**: Clean, responsive design built with React, TailwindCSS, and Lucide icons
- **Real-time Responses**: Fast, intelligent answers to any real estate questions

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- Lucide React (icons)

### Backend
- Node.js
- Express
- OpenAI SDK (for DeepSeek API compatibility)
- CORS

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- DeepSeek API key ([Get one here](https://api.deepseek.com))

## Installation

### 1. Clone or navigate to the project directory

```bash
cd c:/Users/prais/Desktop/aiiii
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your DeepSeek API key:

```
DEEPSEEK_API_KEY=your_actual_deepseek_api_key_here
PORT=5000
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd ../frontend
```

Install dependencies:

```bash
npm install
```

## Running the Application

### Start the Backend

In the `backend` directory:

```bash
npm run dev
```

The backend will start on `http://localhost:5000`

### Start the Frontend

In the `frontend` directory (in a new terminal):

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### Access the Application

Open your browser and navigate to: `http://localhost:3000`

## Project Structure

```
aiiii/
├── backend/
│   ├── server.js           # Express server with DeepSeek API integration
│   ├── package.json        # Backend dependencies
│   ├── .env.example        # Environment variables template
│   └── .gitignore          # Git ignore file
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chat.jsx    # Chat interface component
│   │   │   └── FAQ.jsx     # FAQ accordion component
│   │   ├── App.jsx         # Main application component
│   │   ├── main.jsx        # React entry point
│   │   ├── index.css       # Global styles with Tailwind
│   │   └── lib/
│   │       └── utils.js    # Utility functions
│   ├── index.html          # HTML template
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite configuration
│   ├── tailwind.config.js  # TailwindCSS configuration
│   └── postcss.config.js   # PostCSS configuration
└── README.md               # This file
```

## API Endpoints

### GET /api/faq
Returns all frequently asked questions.

**Response:**
```json
[
  {
    "id": 1,
    "question": "What documents do I need to buy a property?",
    "answer": "To buy a property, you typically need..."
  }
]
```

### POST /api/chat
Processes user messages and returns AI responses.

**Request Body:**
```json
{
  "message": "How much down payment do I need?"
}
```

**Response:**
```json
{
  "type": "faq",
  "answer": "Down payment requirements vary...",
  "question": "How much down payment do I need?"
}
```

Or for AI-generated responses:
```json
{
  "type": "ai",
  "answer": "The answer to your question..."
}
```

## Customization

### Adding FAQs

Edit the `faqData` array in `backend/server.js`:

```javascript
const faqData = [
  {
    id: 1,
    question: "Your question here",
    answer: "Your answer here"
  },
  // Add more FAQs...
];
```

### Modifying AI Behavior

Edit the system prompt in `backend/server.js` to change the AI's personality and behavior:

```javascript
{
  role: "system", 
  content: "You are a helpful real estate assistant..."
}
```

### Changing the Model

To use a different DeepSeek model, modify the model parameter in `backend/server.js`:

```javascript
model: "deepseek-v4-flash",  // or "deepseek-v4-pro"
```

## Environment Variables

- `DEEPSEEK_API_KEY`: Your DeepSeek API key (required)
- `PORT`: Backend server port (default: 5000)

## Troubleshooting

### Backend not starting
- Ensure you've installed dependencies with `npm install`
- Check that your `.env` file exists and contains a valid API key
- Verify port 5000 is not already in use

### Frontend not connecting to backend
- Ensure the backend is running on port 5000
- Check the browser console for CORS errors
- Verify the proxy configuration in `vite.config.js`

### API errors
- Verify your DeepSeek API key is valid
- Check that you have sufficient API credits
- Review the backend console for error messages

## License

This project is open source and available for your real estate company's use.

## Support

For issues or questions about this implementation, please refer to the DeepSeek API documentation at https://api.deepseek.com
