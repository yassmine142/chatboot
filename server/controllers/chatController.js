const chatService = require('../services/chatService');

// Handle incoming chat messages
exports.sendMessage = async (req, res) => {
  try {
    const { message, language = 'en' } = req.body;

    // Validate input
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    // Get bot response
    const reply = await chatService.generateResponse(message, language);

    // Store conversation
    chatService.storeConversation(message, reply);

    res.json({ 
      reply,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in sendMessage:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
};

// Get conversation history
exports.getHistory = (req, res) => {
  try {
    const history = chatService.getConversationHistory();
    res.json({ history });
  } catch (error) {
    console.error('Error in getHistory:', error);
    res.status(500).json({ error: 'Failed to retrieve history' });
  }
};
