# Mini Social Learning Platform

A social learning platform where students can share posts, ask questions, and get help from an AI learning assistant powered by OpenAI.

## Features

- **User Posts**: Create posts to ask questions or share learning topics
- **Post Feed**: View all posts in a simple, interactive feed layout
- **AI Learning Assistant**: Chat with an AI tutor for academic help
- **Ask AI Button**: Get AI-generated explanations for any post topic
- **Real-time Interaction**: Seamless communication between frontend and backend

## Tech Stack

- **Frontend**: React 18
- **Backend**: Node.js with Express
- **AI Integration**: OpenAI API (GPT-4o-mini)
- **Communication**: REST API

## Project Structure

```
mini-social-learning/
│
├── backend/
│   ├── package.json
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── App.css
        ├── index.js
        └── components/
            ├── ChatBot.js
            ├── ChatBot.css
            ├── PostFeed.js
            ├── PostFeed.css
            ├── CreatePost.js
            ├── CreatePost.css
            ├── LearningAI.js
            └── LearningAI.css
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

### Backend Setup

1. Navigate to the backend directory:
```bash
cd mini-social-learning/backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open the `.env` file
   - Replace `your_openai_api_key_here` with your actual OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=5000
```

4. Start the backend server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd mini-social-learning/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Usage

### Creating a Post

1. Enter your name in the "Your name" field
2. Type your question or topic in the textarea (e.g., "Can someone explain recursion?")
3. Click the "Post" button
4. Your post will appear in the feed

### Using the AI Assistant

**Method 1: Ask AI on a Post**
1. Find any post in the feed
2. Click the "Ask AI" button below the post
3. The AI will generate an explanation for that topic

**Method 2: Chat with AI Assistant**
1. Click "Show AI Assistant" in the sidebar
2. Type your question in the chat input
3. Press "Send" or hit Enter
4. The AI will respond with helpful information

### Example Questions

- "What is machine learning?"
- "Explain recursion with an example"
- "How does HTTP work?"
- "What is the difference between var, let, and const?"

## API Endpoints

### POST /chat

Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "Explain machine learning",
  "context": "Optional context for the AI"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Machine learning is a branch of AI that..."
}
```

### GET /health

Check if the server is running.

**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Development

### Running Backend in Development Mode

```bash
cd backend
npm run dev
```

This uses nodemon for auto-reloading on file changes.

### Building Frontend for Production

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build` folder.

## Troubleshooting

### Backend Issues

**Error: "Invalid OpenAI API key"**
- Make sure you've added your actual OpenAI API key to `backend/.env`
- The key should start with `sk-`

**Error: "Port 5000 already in use"**
- Change the PORT in `backend/.env` to another port (e.g., 5001)
- Update the fetch URLs in frontend components to match

### Frontend Issues

**Error: "Could not connect to the server"**
- Make sure the backend server is running on port 5000
- Check that both servers are running simultaneously

**CORS Errors**
- The backend already has CORS enabled
- Make sure you're accessing the frontend through `http://localhost:3000`

## Features in Detail

### Post Feed
- Displays all posts in reverse chronological order (newest first)
- Shows author name, timestamp, and post content
- Each post has an "Ask AI" button for instant AI explanations

### AI Learning Assistant Chatbot
- Persistent chat interface in the sidebar
- Maintains conversation history during the session
- Typing indicators show when AI is processing
- Automatic scrolling to latest messages

### AI Help on Posts
- Click "Ask AI" on any post to get an explanation
- AI provides context-aware responses based on the post content
- Loading states and error handling for better UX

## License

ISC

## Author

Built as a learning project combining social networking with AI-powered education.
