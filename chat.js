const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get messages for a shipment
router.get('/messages/:shipment_id', async (req, res) => {
  try {
    const messages = await Message.getMessagesByShipment(req.params.shipment_id);
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Save new message
router.post('/send', async (req, res) => {
  try {
    const { shipment_id, user_id, user_name, message, is_admin } = req.body;

    if (!message || !user_name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await Message.saveMessage({
      shipment_id,
      user_id,
      user_name,
      message,
      is_admin: is_admin ? 1 : 0
    });

    res.json({ 
      success: true, 
      message_id: result.id,
      data: {
        id: result.id,
        shipment_id,
        user_name,
        message,
        is_admin: is_admin ? 1 : 0,
        created_at: new Date()
      }
    });
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Get all messages (admin)
router.get('/all', async (req, res) => {
  try {
    const messages = await Message.getAllMessages();
    res.json(messages);
  } catch (error) {
    console.error('Error fetching all messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Delete message (admin)
router.delete('/:message_id', async (req, res) => {
  try {
    await Message.deleteMessage(req.params.message_id);
    res.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

// ===== Livechat Conversation System (Customer Support) =====

// Customer: Send message to conversation
router.post('/conversation/send', (req, res) => {
  const { visitorId, message, conversationId } = req.body;

  if (!visitorId || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // If no conversation exists, create one
    if (!conversationId) {
      const createConvSql = `
        INSERT INTO conversations (visitor_id, visitor_name, status)
        VALUES (?, ?, 'open')
      `;

      db.run(createConvSql, [visitorId, visitorId], function(err) {
        if (err) throw err;

        const newConvId = this.lastID;
        saveConversationMessage(newConvId, visitorId, message, false, null);
        res.json({ success: true, conversationId: newConvId });
      });
    } else {
      // Add to existing conversation
      saveConversationMessage(conversationId, visitorId, message, false, null);
      res.json({ success: true, conversationId });
    }
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Save conversation message
function saveConversationMessage(conversationId, visitorId, message, isAdmin, adminName) {
  const { db } = require('../config/database');
  const sql = `
    INSERT INTO conversation_messages (conversation_id, visitor_id, message, is_admin, admin_name)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [conversationId, visitorId, message, isAdmin ? 1 : 0, adminName || null], (err) => {
    if (err) {
      console.error('Error while saving message:', err);
    }
  });
}

// Customer: Get chat history
router.get('/conversation/history/:visitorId', (req, res) => {
  const { visitorId } = req.params;
  const { db } = require('../config/database');

  try {
    // Get latest conversation
    const convSql = `
      SELECT id FROM conversations 
      WHERE visitor_id = ? 
      ORDER BY created_at DESC 
      LIMIT 1
    `;

    db.get(convSql, [visitorId], (err, conversation) => {
      if (err) throw err;

      if (!conversation) {
        return res.json({ messages: [], conversationId: null });
      }

      // Get messages from that conversation
      const msgSql = `
        SELECT * FROM conversation_messages 
        WHERE conversation_id = ? 
        ORDER BY created_at ASC
      `;

      db.all(msgSql, [conversation.id], (err, messages) => {
        if (err) throw err;

        res.json({
          messages: messages || [],
          conversationId: conversation.id
        });
      });
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Admin: Get all conversations
router.get('/admin/conversations', (req, res) => {
  const { db } = require('../config/database');

  try {
    const sql = `
      SELECT c.*, 
             (SELECT COUNT(*) FROM conversation_messages WHERE conversation_id = c.id) as message_count,
             (SELECT message FROM conversation_messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message
      FROM conversations c
      ORDER BY c.updated_at DESC
    `;

    db.all(sql, (err, conversations) => {
      if (err) throw err;

      res.json({
        success: true,
        conversations: conversations || []
      });
    });
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Admin: Send reply to conversation
router.post('/admin/reply', (req, res) => {
  const { conversationId, adminName, message } = req.body;
  const { db } = require('../config/database');

  if (!conversationId || !adminName || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Get conversation to find visitor
    const convSql = `SELECT visitor_id FROM conversations WHERE id = ?`;

    db.get(convSql, [conversationId], (err, conversation) => {
      if (err) throw err;
      if (!conversation) {
        return res.status(404).json({ error: 'Conversation not found' });
      }

      // Save admin message
      saveConversationMessage(conversationId, conversation.visitor_id, message, true, adminName);

      // Update conversation status
      const updateSql = `UPDATE conversations SET status = 'replied', updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
      db.run(updateSql, [conversationId]);

      res.json({ success: true, message: 'Reply sent' });
    });
  } catch (error) {
    console.error('Error sending reply:', error);
    res.status(500).json({ error: 'Failed to send reply' });
  }
});

// Admin: Get conversation messages
router.get('/admin/messages/:conversationId', (req, res) => {
  const { conversationId } = req.params;
  const { db } = require('../config/database');

  try {
    const sql = `
      SELECT * FROM conversation_messages 
      WHERE conversation_id = ? 
      ORDER BY created_at ASC
    `;

    db.all(sql, [conversationId], (err, messages) => {
      if (err) throw err;

      res.json({
        success: true,
        messages: messages || []
      });
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router;
