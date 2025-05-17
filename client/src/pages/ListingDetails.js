import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ListingDetails.css';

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
        <div className="listing-details-container">
            <h2>{listing.title}</h2>
            <p><strong>Category:</strong> {listing.category}</p>
            <p><strong>Description:</strong> {listing.description}</p>
            <p><strong>Price:</strong> ${listing.price}</p>
            <p><strong>Location:</strong> {listing.location}</p>
            <p><strong>Posted by:</strong> {listing.owner_name}</p>
            <p><strong>Contact:</strong> {listing.contact}</p>

            {session && (session.user_id === listing.user_id || session.role === 'admin') && (
                <button className="delete-btn" onClick={handleDelete}>Delete Listing</button>
            )}
            {session?.logged_in && (
                <>
                    <button onClick={() => setShowReport(true)}>Report Listing</button>
                    {showReport && (
                        <div className="report-modal">
                            <textarea
                                placeholder="Enter your report reason"
                                value={reason}
                                onChange={e => setReason(e.target.value)}
                            />
                            <button onClick={submitReport}>Submit Report</button>
                            <button onClick={() => setShowReport(false)}>Cancel</button>
                        </div>
                    )}
                </>
            )}

        </div>
    );
}
