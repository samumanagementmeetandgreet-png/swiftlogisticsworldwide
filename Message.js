const { db } = require('../config/database');

class Message {
  static saveMessage(data) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO chat_messages (shipment_id, user_id, user_name, message, is_admin, file_url)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      const values = [
        data.shipment_id,
        data.user_id,
        data.user_name,
        data.message,
        data.is_admin || 0,
        data.file_url || null
      ];

      db.run(sql, values, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID });
        }
      });
    });
  }

  static getMessagesByShipment(shipment_id) {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM chat_messages WHERE shipment_id = ? ORDER BY created_at ASC`;
      
      db.all(sql, [shipment_id], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static getAllMessages() {
    return new Promise((resolve, reject) => {
      const sql = `SELECT * FROM chat_messages ORDER BY created_at DESC`;
      
      db.all(sql, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static deleteMessage(message_id) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM chat_messages WHERE id = ?';
      
      db.run(sql, [message_id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }
}

module.exports = Message;
