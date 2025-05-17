const express = require("express");
const reports = express.Router();
const DB = require('../DB/dbConn');

reports.use(express.json());

reports.post('/', async (req, res) => {
  const { listingId, reason } = req.body;

  if (!req.session.logged_in) {
    return res.status(401).json({ success: false, message: "Login required to report" });
  }

  if (!reason || !listingId) {
    return res.status(400).json({ success: false, message: "Missing reason or listing ID" });
  }

  try {
    await DB.reportListing(req.session.user_id, listingId, reason);
    res.status(201).json({ success: true, message: "Listing reported" });
  } catch (err) {
    console.error("Report error:", err);
    res.sendStatus(500);
  }
});

reports.get('/', async (req, res) => {
  if (!req.session.logged_in || req.session.role !== 'admin') {
    return res.status(403).json({ success: false, message: "Access denied" });
  }

  try {
    const results = await DB.getAllReports();
    res.json(results);
  } catch (err) {
    console.error("Report fetch error:", err);
    res.sendStatus(500);
  }
});

reports.delete('/:id', async (req, res) => {
  if (!req.session.logged_in || req.session.role !== 'admin') {
    return res.status(403).json({ success: false, message: "Access denied" });
  }

  try {
    await DB.deleteReportById(req.params.id);
    res.json({ success: true, message: "Report resolved" });
  } catch (err) {
    console.error("Report delete error:", err);
    res.sendStatus(500);
  }
});

module.exports = reports;
