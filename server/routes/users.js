const express = require("express");
const users = express.Router();
const DB = require('../DB/dbConn');
const multer = require('multer');
const path = require('path');
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, 'user_' + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

users.use(express.json());

users.post('/register', async (req, res) => {
  const { name, last_name, email, password } = req.body;

  if (!name || !last_name || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required." });
  }

  try {
    const existing = await DB.findUserByEmail(email);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: "Email already registered." });
    }

    await DB.insertUser(name, last_name, email, password);
    return res.status(201).json({ success: true, message: "Registration successful!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "DB error during registration." });
  }
});

users.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  try {
    const result = await DB.findUserByEmail(email);

    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const user = result[0];
    if (user.password === password) {
      req.session.logged_in = true;
      req.session.user_id = user.id;
      req.session.user_email = user.email;
      req.session.user_name = user.name;
      req.session.role = user.role;
      req.session.last_name = user.last_name;

      
      
      
      return res.status(200).json({ success: true, message: "Login successful", user });
    } else {
      return res.status(401).json({ success: false, message: "Incorrect password" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "DB error during login." });
  }
});
users.post('/upload-profile-image', upload.single('image'), (req, res) => {
  const filename = req.file.filename;
  const user_id = req.session.user_id;

  DB.updateUserImage(user_id, filename)
    .then(() => res.json({ success: true, filename }))
    .catch(err => res.status(500).json({ success: false, error: err }));
});

users.post('/update-profile', async (req, res) => {
  const { name, last_name, contact, profile_picture } = req.body;
  const user_id = req.session.user_id;

  if (!user_id) {
    return res.status(401).json({ success: false, message: 'Not logged in.' });
  }

  try {
    await DB.updateUserProfile(user_id, name, last_name, contact, profile_picture);
    res.json({ success: true, message: 'Profile updated.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'DB error during profile update.' });
  }
});

users.get('/session', async (req, res) => {
  if (!req.session.logged_in || !req.session.user_email) {
    return res.json({ logged_in: false });
  }

  try {
    const result = await DB.findUserByEmail(req.session.user_email);
    if (result.length === 0) {
      return res.json({ logged_in: false });
    }

    const user = result[0];

    res.json({
      logged_in: true,
      user_id: user.id,
      user_name: user.name,
      last_name: user.last_name,
      contact: user.contact,
      profile_picture: user.profile_picture,
      role: user.role,
      user_email: user.email
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ logged_in: false, error: err });
  }
});


users.get('/logout', (req, res) => {
  try {
    req.session.destroy(err => {
      if (err) {
        res.json({ status: { success: false, msg: err } });
      } else {
        res.clearCookie('connect.sid');
        res.json({ status: { success: true, msg: null } });
      }
    });
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

module.exports = users;
