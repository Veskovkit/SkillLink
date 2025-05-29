const express = require('express');
const bookings = express.Router();
const DB = require('../DB/dbConn');

// insert new booking
bookings.post('/', async (req, res) => {
  if (!req.session.logged_in) return res.status(401).json({ success: false, message: "Unauthorized" });

  const { listing_id, date, time, note } = req.body;
  const userId = req.session.user_id;

  if (!listing_id || !date || !time) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  try {
    await DB.insertBooking(userId, listing_id, date, time, note || '');
    res.status(201).json({ success: true, message: "Booking submitted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "DB error" });
  }
});

// Get all bookings submitted by the logged-in user
bookings.get('/user', async (req, res) => {
  if (!req.session.logged_in) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const userId = req.session.user_id;
    const bookings = await DB.getUserBookings(userId);
    res.status(200).json({ success: true, bookings });
  } catch (err) {
    console.error("Error fetching user bookings:", err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

//Get all booking requests for one user
bookings.get('/owner', async (req, res) => {
  if (!req.session.logged_in) return res.status(401).json({ success: false, message: "Unauthorized" });

  try {
    const bookings = await DB.getOwnerBookings(req.session.user_id);
    res.status(200).json({ success: true, bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
//Updating the status by owner/admin
bookings.post('/:id/status', async (req, res) => {
  if (!req.session.logged_in) return res.status(401).json({ success: false, message: "Unauthorized" });

  const { id } = req.params;
  const { status } = req.body;

  if (!['accepted', 'declined', 'finished'].includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  try {
    const booking = await DB.getBookingWithOwner(id);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

    const userId = req.session.user_id;
    const isAdmin = req.session.role === 'admin';
    const isOwner = booking.owner_id === userId;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: "Permission denied" });
    }

    await DB.updateBookingStatus(id, status);
    res.status(200).json({ success: true, message: "Status updated." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});



module.exports = bookings;
