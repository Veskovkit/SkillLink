import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ListingDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [listing, setListing] = useState(null);
    const [session, setSession] = useState(null);

    const [showReport, setShowReport] = useState(false);
    const [reason, setReason] = useState('');

    useEffect(() => {
        axios.get(`http://88.200.63.148:5188/api/listings/${id}`)
            .then(res => setListing(res.data))
            .catch(err => console.error("Failed to fetch listing", err));

        axios.get('http://88.200.63.148:5188/api/users/session', { withCredentials: true })
            .then(res => setSession(res.data))
            .catch(err => console.error("Session fetch error", err));
    }, [id]);

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this listing?")) {
            axios.delete(`http://88.200.63.148:5188/api/listings/${id}`, { withCredentials: true })
                .then(() => {
                    alert("Listing deleted.");
                    navigate('/');
                })
                .catch(err => {
                    alert("Delete failed: " + err.response?.data?.message);
                });
        }
    };
    const submitReport = () => {
        if (!reason.trim()) return alert("Please enter a reason");

        axios.post('http://88.200.63.148:5188/api/reports', {
            listingId: listing.id,
            reason
        }, { withCredentials: true })
            .then(() => {
                alert("Report submitted. Thank you.");
                setShowReport(false);
                setReason('');
            })
            .catch(err => {
                alert("Failed to report: ");
            });
    };


    if (!listing) return <p>Loading listing...</p>;

   return (
  <div className="container mt-5" style={{ maxWidth: "700px" }}>
    <div className="mb-4">
      <h2 className="mb-1">{listing.title}</h2>
      <span className="badge bg-secondary">{listing.category}</span>
    </div>

    <ul className="list-group mb-4 shadow-sm">
      <li className="list-group-item"><strong>Description:</strong> {listing.description}</li>
      <li className="list-group-item"><strong>Price:</strong> ${listing.price}</li>
      <li className="list-group-item"><strong>Location:</strong> {listing.location}</li>
      <li className="list-group-item"><strong>Posted by:</strong> {listing.owner_name}</li>
      <li className="list-group-item"><strong>Contact:</strong> {listing.contact}</li>
    </ul>

    {session?.logged_in && (
      <div className="d-flex gap-2 mb-3">
        <button className="btn btn-outline-danger" onClick={() => setShowReport(true)}>Report Listing</button>

        {(session.user_id === listing.user_id || session.role === 'admin') && (
          <>
            <button className="btn btn-warning" onClick={handleDelete}>Delete Listing</button>
          </>
        )}
      </div>
    )}

    {showReport && (
      <div className="mt-4">
        <label className="form-label">Reason for Report</label>
        <textarea
          className="form-control mb-2"
          value={reason}
          onChange={e => setReason(e.target.value)}
        />
        <button className="btn btn-danger me-2" onClick={submitReport}>Submit Report</button>
        <button className="btn btn-secondary" onClick={() => setShowReport(false)}>Cancel</button>
      </div>
    )}
  </div>
);

}
