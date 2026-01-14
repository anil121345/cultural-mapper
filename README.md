# Cultural Mapper 🌍

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-lightgrey.svg)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC.svg)](https://tailwindcss.com/)

A full-stack web application for cross-cultural communication that analyzes messages and rewrites them to bridge cultural gaps between sender and recipient. Powered by Google Gemini AI and based on frameworks by Erin Meyer (The Culture Map) and Geert Hofstede.

## Features ✨

- **Cultural Region Selection**: Choose from 20+ regions including USA, Japan, Germany, UAE, Thailand, Brazil, and more
- **Relationship Context**: Define the professional relationship (Peer-to-Peer, Subordinate-to-Superior, etc.)
- **Tone Settings**: Select from Urgent, Formal, Casual, Diplomatic, or Urgent but Respectful
- **AI-Powered Translation**: Uses Google Gemini to analyze and rewrite messages
- **Cultural Logic Explanation**: Understand why specific changes were made
- **Risk Alerts**: Get warnings about potential misunderstandings
- **Copy to Clipboard**: Easily copy the rewritten message
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Real-time Character Count**: Track message length (max 5000 characters)

## Tech Stack 🛠️

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **Google Gemini API** - AI-powered message translation
- **CORS** - Cross-Origin Resource Sharing support

## Prerequisites 📋

- Node.js 18 or higher
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Installation 🚀

### 1. Clone the repository

```bash
git clone https://github.com/anil121345/cultural-mapper.git
cd cultural-mapper
```

### 2. Set up the Server

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3001
```

### 3. Set up the Client

```bash
cd ../client
npm install
```

## Running the Application 🏃

### Start the Server

In the `server` directory:

```bash
npm start
# Or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:3001`

### Start the Client

In the `client` directory:

```bash
npm run dev
```

The client will run on `http://localhost:5173` (or another port if 5173 is busy)

### Access the Application

Open your browser and navigate to `http://localhost:5173`

## API Documentation 📚

### POST `/api/translate`

Translate a message using cultural context.

**Request Body:**

```json
{
  "senderRegion": "USA",
  "recipientRegion": "Japan",
  "relationship": "Peer-to-Peer",
  "tone": "Diplomatic",
  "message": "We need to discuss the project deadline."
}
```

**Response:**

```json
{
  "rewrittenMessage": "I hope this message finds you well. I wanted to reach out regarding our project timeline...",
  "culturalLogic": "Explanation of cultural adaptations made...",
  "riskAlert": "Warning about potential risks (if any)..."
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad Request (missing fields or invalid input)
- `500` - Server Error (API key issues or Gemini API errors)

### GET `/health`

Health check endpoint to verify server status.

**Response:**

```json
{
  "status": "ok",
  "message": "Cultural Mapper API is running"
}
```

## Project Structure 📁

```
cultural-mapper/
├── client/                      # Frontend React application
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── RegionDropdown.jsx
│   │   │   ├── RelationshipSelector.jsx
│   │   │   ├── ToneSelector.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   ├── ResultsPanel.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── App.jsx              # Main application component
│   │   ├── main.jsx             # Application entry point
│   │   └── index.css            # Tailwind CSS imports
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                      # Backend Node.js application
│   ├── src/
│   │   ├── index.js             # Server entry point
│   │   ├── routes/
│   │   │   └── translate.js     # Translation API routes
│   │   ├── services/
│   │   │   └── geminiService.js # Google Gemini integration
│   │   └── prompts/
│   │       └── culturalMapper.js # System prompt for AI
│   ├── package.json
│   └── .env.example
├── README.md
└── .gitignore
```

## Cultural Framework 🌐

The Cultural Mapper analyzes messages across four critical dimensions:

1. **Directness vs. Indirectness**: Does the recipient prefer explicit "low-context" instructions or subtle "high-context" cues?

2. **Power Distance**: Does the recipient expect formal deference to hierarchy or egalitarian "flat" communication?

3. **Task vs. Relationship**: Does the recipient need "small talk" and rapport-building before business, or do they value brevity and efficiency?

4. **Negative Feedback Style**: Should criticism be delivered directly or "cushioned" between positive observations?

## Example Use Cases 💼

- **International Business Communications**: Adapt emails and messages for global teams
- **Client Communications**: Ensure messages resonate with clients from different cultures
- **Cross-Cultural Collaboration**: Bridge communication gaps in diverse teams
- **Diplomatic Correspondence**: Navigate sensitive international communications
- **Educational Settings**: Learn about cultural communication differences

## Development 🔧

### Available Scripts

#### Server

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload

#### Client

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build

## Error Handling 🚨

The application includes comprehensive error handling:

- **Frontend**: Displays user-friendly error messages
- **Backend**: Returns appropriate HTTP status codes with error details
- **Validation**: Checks for required fields and message length limits
- **API Key Issues**: Clear messaging when API key is missing or invalid

## Security Considerations 🔒

- API keys are stored in environment variables (never commit `.env` files)
- Input validation on both client and server
- Message length limits to prevent abuse
- CORS configured for local development
- Error messages don't expose sensitive information

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📄

ISC

## Acknowledgments 🙏

- Based on cultural frameworks by **Erin Meyer** (The Culture Map)
- Based on cultural dimensions by **Geert Hofstede**
- Powered by **Google Gemini AI**

## Screenshots 📸

_Add screenshots of your application here_

## Support 💬

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ by the Cultural Mapper Team