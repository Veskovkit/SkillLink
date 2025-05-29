import React, { useState } from 'react';
import axios from 'axios';

export default function ReviewModal({ bookingId, onClose, onSubmitted }) {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (!rating) return alert("Please provide a rating.");

    axios.post('http://88.200.63.148:5188/api/reviews', {
      bookingId,
      rating,
      comment
    }, { withCredentials: true })
      .then(() => {
        alert("Review submitted!");
        onSubmitted();
        onClose();
      })
      .catch(() => alert("Failed to submit review."));
  };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center">
      <div className="bg-white p-4 rounded shadow" style={{ width: 400 }}>
        <h5 className="mb-3">Leave a Review</h5>
        <select className="form-select mb-2" value={rating} onChange={e => setRating(e.target.value)}>
          <option value="">Select rating</option>
          {[1,2,3,4,5].map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <textarea
          className="form-control mb-3"
          placeholder="Comment (optional)"
          rows={3}
          value={comment}
          onChange={e => setComment(e.target.value)}
        />
        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}
