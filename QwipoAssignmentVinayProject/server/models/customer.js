const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.db');
const db = new sqlite3.Database(dbPath);

class Customer {
  static create(customerData, callback) {
    const { first_name, last_name, phone_number } = customerData;
    const sql = `INSERT INTO customers (first_name, last_name, phone_number) 
                 VALUES (?, ?, ?)`;
    
    db.run(sql, [first_name, last_name, phone_number], function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          callback({ error: 'Phone number already exists' }, null);
        } else {
          callback(err, null);
        }
      } else {
        callback(null, { id: this.lastID, ...customerData });
      }
    });
  }

  static getAll(search = '', page = 1, limit = 10, sortBy = 'id', order = 'ASC', callback) {
    const offset = (page - 1) * limit;
    let sql = `SELECT * FROM customers`;
    let countSql = `SELECT COUNT(*) as total FROM customers`;
    let params = [];

    if (search) {
      const searchCondition = ` WHERE first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?`;
      sql += searchCondition;
      countSql += searchCondition;
      params = [`%${search}%`, `%${search}%`, `%${search}%`];
    }

    sql += ` ORDER BY ${sortBy} ${order} LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    db.get(countSql, params.slice(0, params.length - 2), (err, countResult) => {
      if (err) {
        callback(err, null);
      } else {
        db.all(sql, params, (err, rows) => {
          if (err) {
            callback(err, null);
          } else {
            callback(null, {
              customers: rows,
              total: countResult.total,
              page,
              totalPages: Math.ceil(countResult.total / limit)
            });
          }
        });
      }
    });
  }

  static getById(id, callback) {
    const sql = `SELECT * FROM customers WHERE id = ?`;
    db.get(sql, [id], (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    });
  }

  static update(id, customerData, callback) {
    const { first_name, last_name, phone_number } = customerData;
    const sql = `UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? 
                 WHERE id = ?`;
    
    db.run(sql, [first_name, last_name, phone_number, id], function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          callback({ error: 'Phone number already exists' }, null);
        } else {
          callback(err, null);
        }
      } else {
        if (this.changes === 0) {
          callback({ error: 'Customer not found' }, null);
        } else {
          callback(null, { id, ...customerData });
        }
      }
    });
  }

  static delete(id, callback) {
    const sql = `DELETE FROM customers WHERE id = ?`;
    db.run(sql, [id], function(err) {
      if (err) {
        callback(err);
      } else {
        if (this.changes === 0) {
          callback({ error: 'Customer not found' });
        } else {
          callback(null);
        }
      }
    });
  }
}

module.exports = Customer;