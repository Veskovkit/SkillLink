import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function MyRequests() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/bookings/user', { withCredentials: true })
      .then(res => setBookings(res.data.bookings))
      .catch(err => console.error("Failed to fetch bookings", err));
  }, []);

  return (
    <div className="container mt-5" style={{ maxWidth: '800px' }}>
      <h2 className="mb-4">My Service Requests</h2>
      {bookings.length === 0 ? (
        <p>You haven't made any bookings yet.</p>
      ) : (
        <ul className="list-group shadow-sm">
          {bookings.map(booking => (
            <li key={booking.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">
                  <Link to={`/listing/${booking.listing_id}`}>{booking.listing_title}</Link>
                </h5>
                <p className="mb-1">
                  <strong>Date:</strong> {booking.date} <strong>Time:</strong> {booking.time}
                </p>
                <p className="mb-0">
                  <strong>Status:</strong> <span className={`badge bg-${getStatusColor(booking.status)}`}>{booking.status}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'accepted': return 'success';
    case 'declined': return 'danger';
    case 'finished': return 'primary';
    default: return 'secondary';
  }
}
