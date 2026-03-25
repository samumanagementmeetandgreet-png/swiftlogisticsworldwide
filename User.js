const { db } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static createUser(data) {
    return new Promise((resolve, reject) => {
      const hashedPassword = bcrypt.hashSync(data.password, 10);
      
      const sql = `
        INSERT INTO users (username, email, password, role, fullname, phone, address)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        data.username,
        data.email,
        hashedPassword,
        data.role || 'customer',
        data.fullname,
        data.phone,
        data.address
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

  static getUserByEmail(email) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users WHERE email = ?';
      
      db.get(sql, [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  static getUserByUsername(username) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users WHERE username = ?';
      
      db.get(sql, [username], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  static verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  static getAllAdmins() {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT id, username, email, fullname, role FROM users WHERE role = "admin"';
      
      db.all(sql, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
}

module.exports = User;
