const express = require('express');
const reviews = express.Router();
const DB = require('../DB/dbConn');

// Get bookings eligible for review
reviews.get('/pending', async (req, res) => {
  if (!req.session.logged_in) return res.status(401).json({ success: false });
  try {
    const bookings = await DB.getPendingReviews(req.session.user_id);
    res.status(200).json({ success: true, bookings });
  } catch (err) {
    console.error("Error fetching review-eligible bookings:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Post a review
reviews.post('/', async (req, res) => {
  if (!req.session.logged_in) return res.status(401).json({ success: false });

  const { bookingId, rating, comment } = req.body;
  const reviewerId = req.session.user_id;

  if (!bookingId || !rating) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  try {
    await DB.addReview(bookingId, reviewerId, rating, comment || '');
    res.status(201).json({ success: true, message: "Review submitted." });
  } catch (err) {
    console.error("Error submitting review:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
});
//get reviews for a listing
reviews.get('/listing/:id', async (req, res) => {
  try {
    const listingId = req.params.id;
    const reviews = await DB.getReviewsByListing(listingId);
    res.json({ success: true, reviews });
  } catch (err) {
    console.error("Error fetching reviews for listing:", err);
    res.status(500).json({ success: false });
  }
});


module.exports = reviews;
