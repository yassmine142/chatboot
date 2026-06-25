# 🤖 Intelligent Web Chatbot

A modern, responsive web chatbot built with Node.js, Express, and vanilla JavaScript. Features multilingual support, real-time messaging, dark/light theme, and conversation history.

## ✨ Features

### Core Features
- 💬 **Real-time Chat Interface** - Instant message display with smooth animations
- 🌍 **Multilingual Support** - English, French, and Arabic
- 🎨 **Dark/Light Theme** - Toggle between themes with preferences saved locally
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 💾 **Conversation History** - Automatically stores chat history in JSON
- ⚡ **Fast & Lightweight** - No external dependencies on frontend

### Backend Features
- 🚀 **Express.js Server** - RESTful API for chat messages
- 📦 **Modular Architecture** - Separation of concerns (routes, controllers, services)
- 🔒 **Input Validation** - Secure message handling
- 📝 **Error Handling** - Comprehensive error management
- 🌐 **CORS Support** - Ready for frontend-backend integration

### Optional Advanced Features
- 🔐 User Authentication
- 🗄️ MongoDB Integration
- 🔗 WebSocket Support (real-time communication)
- 🤖 OpenAI API Integration
- 📊 Analytics Dashboard

## 🎯 Project Structure

```
chatbot/
├── server/
│   ├── server.js              # Main Express server
│   ├── routes/
│   │   └── chatRoutes.js       # Chat API routes
│   ├── controllers/
│   │   └── chatController.js   # Request handlers
│   ├── services/
│   │   └── chatService.js      # Business logic
│   └── data/
│       └── conversations.json  # Chat history
│
├── public/
│   ├── index.html              # Main HTML template
│   ├── style.css               # Responsive styling
│   └── script.js               # Client-side logic
│
├── package.json                # Dependencies
├── .env                        # Environment variables
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment (optional):**
   Edit `.env` file to customize:
   ```
   PORT=3000
   NODE_ENV=development
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Access the chatbot:**
   Open your browser and navigate to `http://localhost:3000`

## 📝 API Documentation

### POST /api/chat

Send a message to the chatbot and receive a response.

**Request:**
```json
{
  "message": "Hello, how are you?",
  "language": "en"
}
```

**Response:**
```json
{
  "reply": "Hello! How can I help you today?",
  "timestamp": "2026-06-25T10:30:00.000Z"
}
```

### GET /api/chat/history

Retrieve the conversation history.

**Response:**
```json
{
  "history": [
    {
      "timestamp": "2026-06-25T10:30:00.000Z",
      "user": "Hello",
      "bot": "Hello! How can I help you today?"
    }
  ]
}
```

## 🎨 Features Usage

### Language Selection
Click the language dropdown to switch between English, French, and Arabic. Your preference is saved locally.

### Theme Toggle
Click the moon icon (🌙) in the header to switch to dark theme, or sun icon (☀️) to switch to light theme.

### Clear Conversation
Click the trash icon (🗑️) to clear all messages and start fresh.

## 💡 How the Chatbot Works

1. **User Input**: User types a message in the input field
2. **Validation**: Message is validated (not empty)
3. **API Call**: Message is sent to `/api/chat` endpoint
4. **Processing**: Server analyzes message using knowledge base
5. **Response Generation**: Bot generates appropriate response based on language
6. **Storage**: Conversation is stored in `conversations.json`
7. **Display**: Response is displayed in real-time with timestamp
8. **History**: All messages are accessible via `/api/chat/history`

## 🔧 Customization

### Adding New Responses

Edit [server/services/chatService.js](server/services/chatService.js) and add to the `knowledgeBase`:

```javascript
knowledgeBase: {
  en: {
    greetings: [...],
    responses: {
      greeting: 'Your custom greeting'
      // Add more responses
    }
  }
}
```

### Styling

Modify [public/style.css](public/style.css) to customize:
- Colors (CSS variables at top)
- Typography
- Layout
- Animations
- Responsive breakpoints

### Integration with OpenAI

To add AI-powered responses, modify `generateResponse` in [server/services/chatService.js](server/services/chatService.js):

```javascript
const openai = require('openai');
// Add your OpenAI implementation
```

## 📊 Data Storage

Conversations are stored in `server/data/conversations.json` with the following structure:

```json
[
  {
    "timestamp": "2026-06-25T10:30:00.000Z",
    "user": "Hello",
    "bot": "Hello! How can I help you today?"
  }
]
```

## 🌐 Supported Languages

- 🇬🇧 English
- 🇫🇷 Français
- 🇸🇦 العربية

## 📱 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Considerations

- ✅ Input validation on both frontend and backend
- ✅ CORS enabled for secure cross-origin requests
- ✅ Error messages don't expose server details
- ✅ No sensitive data in client-side code

### Future Security Enhancements
- Rate limiting on API endpoints
- JWT authentication
- HTTPS/TLS encryption
- Content Security Policy (CSP)
- XSS and CSRF protection

## 🚀 Deployment

### Local Development
```bash
npm start
```

### Production (using PM2)
```bash
npm install -g pm2
pm2 start server/server.js --name chatbot
pm2 startup
pm2 save
```

### Docker (optional)
Create a `Dockerfile`:
```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]
```

## 📦 Dependencies

- **express** - Web framework
- **cors** - Cross-Origin Resource Sharing
- **body-parser** - Request parsing
- **dotenv** - Environment variables

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

### Future Enhancements
- [ ] User authentication system
- [ ] MongoDB integration
- [ ] WebSocket for real-time updates
- [ ] OpenAI/GPT integration
- [ ] Message search functionality
- [ ] User profiles and preferences
- [ ] Admin dashboard
- [ ] Analytics and insights
- [ ] Export conversations to PDF/CSV
- [ ] Voice input support

## 📄 License

MIT License - feel free to use this project for commercial or personal purposes.

## 👨‍💻 Author

Created as an intelligent chatbot solution for web applications.

## 📞 Support

For issues, questions, or suggestions, please open an issue or contact the development team.

---

**Happy Chatting! 🚀**
