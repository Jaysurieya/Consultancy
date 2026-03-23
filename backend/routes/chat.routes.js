const express = require('express');
const router = express.Router();

// Proxy route for Chat API calls to Ollama or standard LLM endpoints
// This prevents CORS errors from the frontend missing headers, and secures the API Key
router.post('/', async (req, res) => {
  try {
    const { model, messages, stream } = req.body;

    const apiUrl = process.env.OLLAMA_API_URL || 'https://ollama.com/api/chat';
    const apiKey = process.env.OLLAMA_API_KEY || '';

    // Forward the configured API key from the secure backend
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { 'Authorization': `Bearer ${apiKey}` } : {})
      },
      body: JSON.stringify({
        model: model || 'qwen3.5:cloud',
        messages: messages || [],
        stream: stream || false
      })
    });

    if (!response.ok) {
      console.error(`Ollama backend request failed with status: ${response.status}`);
      return res.status(response.status).json({ error: 'Upstream API failure' });
    }

    const data = await response.json();
    return res.json(data);

  } catch (error) {
    console.error('Chat routing error:', error);
    res.status(500).json({ error: 'Failed to process chat request securely' });
  }
});

module.exports = router;
