const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// POST route for chat messages
router.post('/', chatController.sendMessage);

// GET route to retrieve conversation history
router.get('/history', chatController.getHistory);

module.exports = router;
