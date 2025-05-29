const mysql = require('mysql2');
require('dotenv').config(); // This loads the .env file
const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE,
})

conn.connect((err) => {
  if (err) {
    console.log("ERROR: " + err.message);
    return;
  }
  console.log('Connection established');
})

let db = {};

// Query to find user by email
db.findUserByEmail = (email) => {
  return new Promise((resolve, reject) => {
    conn.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

// Query to insert a new user
db.insertUser = (name, last_name, email, password) => {
  return new Promise((resolve, reject) => {
    conn.query(
      'INSERT INTO users (name, last_name, email, password) VALUES (?, ?, ?, ?)',
      [name, last_name, email, password],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};
//insert a new listing
db.insertListing = (user_id, title, description, category, price, location) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO listings (user_id, title, description, category, price, location)
      VALUES (?, ?, ?, ?, ?, ?)`;
    conn.query(sql, [user_id, title, description, category, price, location], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

db.getAllListings = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT l.*, u.name AS owner_name, u.last_name AS owner_lastname
      FROM listings l
      JOIN users u ON l.user_id = u.id
      ORDER BY l.created_id DESC
    `;
    conn.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

db.getListingById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT l.*, u.name AS owner_name, u.last_name AS owner_lastname, u.contact, u.profile_picture
      FROM listings l
      JOIN users u ON l.user_id = u.id
      WHERE l.id = ?
    `;

    conn.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]); 
    });
  });
};

db.searchListings = (category, keyword) => {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT l.*, u.name AS owner_name
      FROM listings l
      JOIN users u ON l.user_id = u.id
      WHERE 1=1
    `;
    const values = [];

    if (category) {
      sql += ` AND l.category = ?`;
      values.push(category);
    }

    if (keyword) {
      sql += ` AND (l.title LIKE ? OR l.description LIKE ?)`;
      values.push(`%${keyword}%`, `%${keyword}%`);
    }

    sql += ` ORDER BY l.created_id DESC`;

    conn.query(sql, values, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

db.deleteListingById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = `DELETE FROM listings WHERE id = ?`;
    conn.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
db.reportListing = (userId, listingId, reason) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO reports (reported_by, service_id, reason)
      VALUES (?, ?, ?)
    `;
    conn.query(sql, [userId, listingId, reason], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
db.getAllReports = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT r.id, r.reason, r.service_id, u.id AS reporter_id, u.name AS reporter_name, l.title AS listing_title
      FROM reports r
      JOIN users u ON r.reported_by = u.id
      JOIN listings l ON r.service_id = l.id
      ORDER BY r.id DESC
    `;
    conn.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

db.deleteReportById = (id) => {
  return new Promise((resolve, reject) => {
    conn.query(`DELETE FROM reports WHERE id = ?`, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
db.updateUserImage = (user_id, filename) => {
  return new Promise((resolve, reject) => {
    conn.query('UPDATE users SET profile_picture = ? WHERE id = ?', [filename, user_id], (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
};
db.updateUserProfile = (id, name, last_name, contact, profile_picture) => {
  return new Promise((resolve, reject) => {
    conn.query(
      'UPDATE users SET name = ?, last_name = ?, contact = ?, profile_picture = ? WHERE id = ?',
      [name, last_name, contact, profile_picture, id],
      (err, res) => {
        if (err) return reject(err);
        resolve(res);
      }
    );
  });
};
db.insertBooking = (userId, listingId, date, time, note) => {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO bookings (user_id, listing_id, date, time, note, status)
                 VALUES (?, ?, ?, ?, ?, 'pending')`;
    conn.query(sql, [userId, listingId, date, time, note], (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
};

db.getUserBookings = (userId) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT b.id, b.date, b.time, b.status, b.note, b.created_at,
             l.title AS listing_title, l.id AS listing_id,
             CASE WHEN r.id IS NULL THEN 0 ELSE 1 END AS has_review
      FROM bookings b
      JOIN listings l ON b.listing_id = l.id
      LEFT JOIN reviews r ON r.booking_id = b.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC
    `;
    conn.query(sql, [userId], (err, results) => {
      if (err) return reject(err);
      return resolve(results);
    });
  });
};
db.getOwnerBookings = (ownerId) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT b.*, l.title AS listing_title, u.name AS user_name, u.email AS user_email
      FROM bookings b
      JOIN listings l ON b.listing_id = l.id
      JOIN users u ON b.user_id = u.id
      WHERE l.user_id = ?
      ORDER BY b.created_at DESC
    `;
    conn.query(sql, [ownerId], (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
};
db.updateBookingStatus = (bookingId, status) => {
  return new Promise((resolve, reject) => {
    const sql = `UPDATE bookings SET status = ? WHERE id = ?`;
    conn.query(sql, [status, bookingId], (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
};

db.getBookingWithOwner = (bookingId) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT b.*, l.user_id AS owner_id
      FROM bookings b
      JOIN listings l ON b.listing_id = l.id
      WHERE b.id = ?
    `;
    conn.query(sql, [bookingId], (err, res) => {
      if (err) return reject(err);
      resolve(res[0]);
    });
  });
};
db.addReview = (bookingId, reviewerId, rating, comment) => {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO reviews (booking_id, reviewer_id, rating, comment) VALUES (?, ?, ?, ?)`;
    conn.query(sql, [bookingId, reviewerId, rating, comment], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
db.getReviewsByListing = (listingId) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        r.rating, r.comment, r.created_at,
        u.name, u.last_name, u.profile_picture
      FROM reviews r
      JOIN bookings b ON r.booking_id = b.id
      JOIN users u ON r.reviewer_id = u.id
      WHERE b.listing_id = ?
      ORDER BY r.created_at DESC
    `;
    conn.query(sql, [listingId], (err, results) => {
      if (err) return reject(err);
      return resolve(results);
    });
  });
};



module.exports = db;