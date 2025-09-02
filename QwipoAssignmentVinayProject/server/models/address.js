const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.db');
const db = new sqlite3.Database(dbPath);

class Address {
  static create(customerId, addressData, callback) {
    const { address_details, city, state, pin_code } = addressData;
    const sql = `INSERT INTO addresses (customer_id, address_details, city, state, pin_code) 
                 VALUES (?, ?, ?, ?, ?)`;
    
    db.run(sql, [customerId, address_details, city, state, pin_code], function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, customer_id: customerId, ...addressData });
      }
    });
  }

  static getByCustomerId(customerId, callback) {
    const sql = `SELECT * FROM addresses WHERE customer_id = ?`;
    db.all(sql, [customerId], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  static update(id, addressData, callback) {
    const { address_details, city, state, pin_code } = addressData;
    const sql = `UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ? 
                 WHERE id = ?`;
    
    db.run(sql, [address_details, city, state, pin_code, id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        if (this.changes === 0) {
          callback({ error: 'Address not found' }, null);
        } else {
          callback(null, { id, ...addressData });
        }
      }
    });
  }

  static delete(id, callback) {
    const sql = `DELETE FROM addresses WHERE id = ?`;
    db.run(sql, [id], function(err) {
      if (err) {
        callback(err);
      } else {
        if (this.changes === 0) {
          callback({ error: 'Address not found' });
        } else {
          callback(null);
        }
      }
    });
  }

  static searchByLocation(field, value, callback) {
    const sql = `SELECT a.*, c.first_name, c.last_name 
                 FROM addresses a 
                 JOIN customers c ON a.customer_id = c.id 
                 WHERE a.${field} LIKE ?`;
    
    db.all(sql, [`%${value}%`], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }
}

module.exports = Address;