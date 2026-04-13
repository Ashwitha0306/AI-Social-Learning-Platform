const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Select model
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

app.post('/chat', async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemPrompt = context
      ? `You are a helpful learning assistant. A student asked about: "${context}". Provide a clear educational explanation.\n\nQuestion: ${message}`
      : `You are a helpful learning assistant. Answer the student's question clearly and concisely.\n\nQuestion: ${message}`;

    // Generate response
    const result = await model.generateContent(systemPrompt);
    const response = result.response.text();

    res.json({
      success: true,
      response: response
    });

  } catch (error) {
    console.error("Gemini API Error:", error);

    res.status(500).json({
      error: "Failed to get AI response. Please try again."
    });
  }
});

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: "Server is running",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});