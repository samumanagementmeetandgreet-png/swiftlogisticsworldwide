const { db } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Shipment {
  static createShipment(data) {
    return new Promise((resolve, reject) => {
      const tracking_number = 'SWIFT-' + uuidv4().substring(0, 12).toUpperCase();
      
      const sql = `
        INSERT INTO shipments (
          tracking_number, sender_name, sender_email, sender_phone, 
          sender_address, receiver_name, receiver_email, receiver_phone,
          receiver_address, package_weight, package_description, 
          preferred_delivery_days, status, proof_of_delivery, proof_file_name
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
      `;

      const values = [
        tracking_number,
        data.sender_name,
        data.sender_email,
        data.sender_phone,
        data.sender_address,
        data.receiver_name,
        data.receiver_email,
        data.receiver_phone,
        data.receiver_address,
        data.package_weight,
        data.package_description,
        data.preferred_delivery_days,
        data.proof_file_path || null,
        data.proof_file_name || null
      ];

      db.run(sql, values, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, tracking_number });
        }
      });
    });
  }

  static getShipmentByTracking(tracking_number) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM shipments WHERE tracking_number = ?';
      
      db.get(sql, [tracking_number], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  static getAllShipments() {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM shipments ORDER BY created_at DESC';
      
      db.all(sql, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static updateShipmentStatus(shipment_id, status, location = null, notes = null) {
    return new Promise((resolve, reject) => {
      const updateSql = `UPDATE shipments SET status = ?, current_location = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
      
      db.run(updateSql, [status, location, shipment_id], function(err) {
        if (err) {
          reject(err);
        } else {
          // Add to tracking history
          const historySql = `INSERT INTO tracking_history (shipment_id, status, location, notes) VALUES (?, ?, ?, ?)`;
          db.run(historySql, [shipment_id, status, location, notes], (histErr) => {
            if (histErr) {
              reject(histErr);
            } else {
              resolve({ changes: this.changes });
            }
          });
        }
      });
    });
  }

  static getTrackingHistory(shipment_id) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM tracking_history WHERE shipment_id = ? ORDER BY timestamp ASC';
      
      db.all(sql, [shipment_id], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  static uploadProofOfDelivery(shipment_id, file_path, file_name) {
    return new Promise((resolve, reject) => {
      const sql = `UPDATE shipments SET proof_of_delivery = ?, proof_file_name = ? WHERE id = ?`;
      
      db.run(sql, [file_path, file_name, shipment_id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }

  static holdShipment(shipment_id, reason) {
    return Shipment.updateShipmentStatus(shipment_id, 'on_hold', null, reason);
  }

  static releaseShipment(shipment_id) {
    return Shipment.updateShipmentStatus(shipment_id, 'in_transit', null, 'Released from hold');
  }

  static putInCustoms(shipment_id, customsInfo) {
    return Shipment.updateShipmentStatus(shipment_id, 'customs_clearance', null, customsInfo);
  }

  static deleteShipment(shipment_id) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM shipments WHERE id = ?';
      
      db.run(sql, [shipment_id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
    });
  }
}

module.exports = Shipment;
