import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import tutoringImg from '../category-images/tutoring.jpg';
import plumbingImg from '../category-images/plumbing.jpg';
import babysittingImg from '../category-images/babysitting.jpg';
import fitnessImg from '../category-images/fitness.jpg';
import UserProfile from '../components/UserProfile';

const getCategoryImage = (category) => {
      switch (category) {
        case 'Tutoring': return tutoringImg;
        case 'Plumbing': return plumbingImg;
        case 'Babysitting': return babysittingImg;
        case 'Fitness': return fitnessImg;
        default: return tutoringImg;
  }
};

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
  <div className="container mt-5" style={{ maxWidth: "900px" }}>
    <div className="card shadow-sm p-4">
      <img
        src={getCategoryImage(listing.category)}
        alt={listing.category}
        className="img-fluid rounded mb-4"
        style={{ maxHeight: '280px', objectFit: 'cover', width: '100%' }}
      />
      <h2 className="mb-1">{listing.title}</h2>
      <h6 className="text-muted mb-4">{listing.category}</h6>

      <div className="bg-light p-3 rounded mb-4">
        <strong>Description:</strong>
        <p className="mb-0">{listing.description}</p>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <p><strong>Price:</strong> ${listing.price}</p>
          <p><strong>Location:</strong> {listing.location}</p>
        </div>
      <div className="col-md-6 d-flex justify-content-end align-items-start">
        <UserProfile user={{
          name: listing.owner_name,
          last_name: listing.owner_lastname,
          contact: listing.contact,
          profile_picture: listing.profile_picture
        }} />
        </div>
      </div>

      {session?.logged_in && (
        <div className="d-flex gap-2">
          <button className="btn btn-outline-danger" onClick={() => setShowReport(true)}>Report Listing</button>

          {(session.user_id === listing.user_id || session.role === 'admin') && (
            <>
              <button className="btn btn-warning" onClick={handleDelete}>Delete</button>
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
  </div>
);


}
