import React, { useState } from 'react';
import axios from 'axios';

export default function BookNowForm({ listingId, onClose }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = () => {
    if (!date || !time) return alert("Please select a date and time.");

    axios.post('http://88.200.63.148:5188/api/bookings', {
      listing_id: listingId,
      date,
      time,
      note
    }, { withCredentials: true })
      .then(() => {
        alert("Booking request submitted!");
        setDate('');
        setTime('');
        setNote('');
        onClose();
      })
      .catch(() => alert("Failed to submit booking."));
  };

  return (
    <div className="mt-4 border p-3 rounded bg-light">
      <h5 className="mb-3">Request Booking</h5>
      <div className="mb-3">
        <label>Date</label>
        <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      <div className="mb-3">
        <label>Time</label>
        <input type="time" className="form-control" value={time} onChange={e => setTime(e.target.value)} />
      </div>
      <div className="mb-3">
        <label>Note</label>
        <textarea className="form-control" value={note} onChange={e => setNote(e.target.value)} />
      </div>
      <button className="btn btn-primary me-2" onClick={handleSubmit}>Submit Booking</button>
      <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
    </div>
  );
}
