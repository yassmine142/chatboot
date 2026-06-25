// DOM Elements
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const languageSelect = document.getElementById('languageSelect');
const themeToggle = document.getElementById('themeToggle');
const clearHistory = document.getElementById('clearHistory');

// State
let currentLanguage = 'en';
let isWelcomeShown = true;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeEventListeners();
  loadTheme();
  loadLanguagePreference();
});

// Event Listeners
function initializeEventListeners() {
  sendBtn.addEventListener('click', sendMessage);
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  languageSelect.addEventListener('change', (e) => {
    currentLanguage = e.target.value;
    localStorage.setItem('language', currentLanguage);
  });
  themeToggle.addEventListener('click', toggleTheme);
  clearHistory.addEventListener('click', clearConversation);
}

// Send message function
async function sendMessage() {
  const message = messageInput.value.trim();
  
  if (!message) return;

  // Remove welcome message on first message
  if (isWelcomeShown) {
    messagesContainer.innerHTML = '';
    isWelcomeShown = false;
  }

  // Add user message to UI
  addMessageToUI(message, 'user');
  messageInput.value = '';
  messageInput.focus();
  sendBtn.disabled = true;

  try {
    // Send message to server
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        language: currentLanguage
      })
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    
    // Add bot response to UI
    addMessageToUI(data.reply, 'bot', data.timestamp);
  } catch (error) {
    console.error('Error sending message:', error);
    const errorMessage = getErrorMessage(currentLanguage);
    addMessageToUI(errorMessage, 'bot');
  } finally {
    sendBtn.disabled = false;
  }
}

// Add message to UI
function addMessageToUI(content, sender, timestamp = null) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}`;

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = content;

  messageDiv.appendChild(contentDiv);

  if (timestamp && sender === 'bot') {
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-timestamp';
    timeDiv.textContent = formatTime(timestamp);
    messageDiv.appendChild(timeDiv);
  }

  messagesContainer.appendChild(messageDiv);

  // Auto-scroll to bottom
  scrollToBottom();
}

// Scroll to bottom of messages
function scrollToBottom() {
  setTimeout(() => {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 0);
}

// Format timestamp
function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString(currentLanguage, { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

// Get error message based on language
function getErrorMessage(language) {
  const messages = {
    en: 'Sorry, I could not process your message. Please try again.',
    fr: 'Désolé, je n\'ai pas pu traiter votre message. Veuillez réessayer.',
    ar: 'عذراً، لم أتمكن من معالجة رسالتك. يرجى المحاولة مرة أخرى.'
  };
  return messages[language] || messages.en;
}

// Toggle theme
function toggleTheme() {
  const isDarkTheme = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
  themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
}

// Load theme preference
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
  } else {
    themeToggle.textContent = '🌙';
  }
}

// Load language preference
function loadLanguagePreference() {
  const savedLanguage = localStorage.getItem('language') || 'en';
  currentLanguage = savedLanguage;
  languageSelect.value = savedLanguage;
}

// Clear conversation
function clearConversation() {
  if (confirm('Are you sure you want to clear the conversation?')) {
    messagesContainer.innerHTML = `
      <div class="welcome-message">
        <h2>Welcome to Chatbot! 👋</h2>
        <p>Start a conversation by typing your message below.</p>
      </div>
    `;
    isWelcomeShown = true;
    messageInput.value = '';
    messageInput.focus();
  }
}

// Prevent form submission
document.querySelector('.input-group').addEventListener('submit', (e) => {
  e.preventDefault();
});
