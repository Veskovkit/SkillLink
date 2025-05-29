import React, { useState } from 'react';
import axios from 'axios';

export default function ReportForm({ listingId, onClose }) {
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    if (!reason.trim()) return alert("Please enter a reason");

    axios.post('http://88.200.63.148:5188/api/reports', {
      listingId,
      reason
    }, { withCredentials: true })
      .then(() => {
        alert("Report submitted. Thank you.");
        setReason('');
        onClose();
      })
      .catch(() => alert("Failed to report."));
  };

  return (
    <div className="mt-4 border p-3 rounded bg-light">
      <h5 className="mb-3">Report Listing</h5>
      <textarea
        className="form-control mb-2"
        placeholder="Explain why you're reporting this listing"
        value={reason}
        onChange={e => setReason(e.target.value)}
      />
      <button className="btn btn-danger me-2" onClick={handleSubmit}>Submit Report</button>
      <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
    </div>
  );
}
