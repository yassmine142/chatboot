const fs = require('fs');
const path = require('path');

const HISTORY_FILE = path.join(__dirname, '../data/conversations.json');

// Knowledge base for responses
const knowledgeBase = {
  en: {
    greetings: [
      'hello', 'hi', 'hey', 'greetings', 'good morning', 
      'good afternoon', 'good evening', 'howdy'
    ],
    responses: {
      greeting: 'Hello! How can I help you today?',
      help: 'I can help you with various questions and tasks. Feel free to ask me anything!',
      name: 'I am a helpful chatbot. How can I assist you?',
      default: 'That\'s interesting! Could you tell me more about that?'
    }
  },
  fr: {
    greetings: [
      'bonjour', 'salut', 'bonsoir', 'allo', 'coucou'
    ],
    responses: {
      greeting: 'Bonjour! Comment puis-je vous aider?',
      help: 'Je peux vous aider avec diverses questions. N\'hésitez pas à me poser vos questions!',
      name: 'Je suis un assistant conversationnel. Comment puis-je vous aider?',
      default: 'C\'est intéressant! Pouvez-vous m\'en dire plus?'
    }
  },
  ar: {
    greetings: [
      'السلام عليكم', 'مرحبا', 'أهلا', 'صباح الخير', 'مساء الخير'
    ],
    responses: {
      greeting: 'السلام عليكم! كيف يمكنني مساعدتك؟',
      help: 'يمكنني مساعدتك في أسئلة مختلفة. لا تتردد في طرح أسئلتك!',
      name: 'أنا مساعد ذكي. كيف يمكنني مساعدتك؟',
      default: 'هذا مثير للاهتمام! هل يمكنك أن تخبرني المزيد؟'
    }
  }
};

// Initialize data directory if it doesn't exist
const ensureDataDirectory = () => {
  const dataDir = path.join(__dirname, '../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

// Generate intelligent response
const generateResponse = async (userMessage, language = 'en') => {
  const lang = knowledgeBase[language] || knowledgeBase.en;
  const message = userMessage.toLowerCase().trim();

  // Check for greetings
  if (lang.greetings.some(greeting => message.includes(greeting))) {
    return lang.responses.greeting;
  }

  // Check for help request
  if (message.includes('help') || message.includes('aide') || message.includes('مساعدة')) {
    return lang.responses.help;
  }

  // Check for name questions
  if (message.includes('name') || message.includes('nom') || message.includes('اسمك')) {
    return lang.responses.name;
  }

  // Default response
  return lang.responses.default;
};

// Store conversation to file
const storeConversation = (userMessage, botReply) => {
  ensureDataDirectory();
  
  let conversations = [];
  if (fs.existsSync(HISTORY_FILE)) {
    try {
      const data = fs.readFileSync(HISTORY_FILE, 'utf8');
      conversations = JSON.parse(data);
    } catch (error) {
      console.error('Error reading history file:', error);
    }
  }

  conversations.push({
    timestamp: new Date().toISOString(),
    user: userMessage,
    bot: botReply
  });

  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(conversations, null, 2));
  } catch (error) {
    console.error('Error writing to history file:', error);
  }
};

// Get conversation history
const getConversationHistory = () => {
  ensureDataDirectory();
  
  if (!fs.existsSync(HISTORY_FILE)) {
    return [];
  }

  try {
    const data = fs.readFileSync(HISTORY_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading history file:', error);
    return [];
  }
};

module.exports = {
  generateResponse,
  storeConversation,
  getConversationHistory
};
