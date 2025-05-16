const express = require("express");
const listings = express.Router();
const DB = require('../DB/dbConn');

listings.use(express.json());

listings.post('/create', async (req, res) => {
  const { title, description, category, price, location } = req.body;

  if (!req.session.logged_in) {
    return res.status(401).json({ success: false, message: "Login required" });
  }

  if (!title || !description || !category || !price || !location) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    await DB.insertListing(
      req.session.user_id,
      title,
      description,
      category,
      price,
      location
    );
    return res.status(201).json({ success: true, message: "Listing created" });
  } catch (err) {
    console.error("Listing creation failed:", err);
    return res.status(500).json({ success: false, message: "Database error" });
  }
});

listings.get('/all', async (req, res) => {
  try {
    const data = await DB.getAllListings();
    res.json(data);
  } catch (err) {
    console.error("Get listings error:", err);
    res.sendStatus(500);
  }
});

listings.get('/search', async (req, res) => {
  const { category, q } = req.query;

  try {
    const results = await DB.searchListings(category, q);
    res.json(results);
  } catch (err) {
    console.error("Search error:", err);
    res.sendStatus(500);
  }
});

listings.get('/:id', async (req, res) => {
  const listingId = req.params.id;

  try {
    const listing = await DB.getListingById(listingId);
    if (!listing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }
    res.json(listing);
  } catch (err) {
    console.error("Error fetching listing:", err);
    res.sendStatus(500);
  }
});

listings.delete('/:id', async (req, res) => {
  const listingId = req.params.id;

  if (!req.session.logged_in) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const listing = await DB.getListingById(listingId);

    if (!listing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    const isOwner = listing.user_id === req.session.user_id;
    const isAdmin = req.session.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    await DB.deleteListingById(listingId);
    res.json({ success: true, message: "Listing deleted" });
  } catch (err) {
    console.error("Delete error:", err);
    res.sendStatus(500);
  }
});





module.exports = listings;
