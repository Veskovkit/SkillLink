import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    axios.get('http://88.200.63.148:5188/api/bookings/owner', { withCredentials: true })
      .then(res => setBookings(res.data.bookings))
      .catch(err => console.error("Fetch error", err));
  };

  const updateStatus = (id, status) => {
    axios.post(`http://88.200.63.148:5188/api/bookings/${id}/status`, { status }, { withCredentials: true })
      .then(() => fetchBookings())
      .catch(err => alert("Failed to update status"));
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '850px' }}>
      <h2 className="mb-4">Bookings for My Listings</h2>
      {bookings.length === 0 ? (
        <p>No bookings received yet.</p>
      ) : (
        <ul className="list-group shadow-sm">
          {bookings.map(booking => (
            <li key={booking.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="mb-1">{booking.listing_title}</h5>
                  <p className="mb-1">
                    <strong>Booked by:</strong> {booking.user_name} ({booking.user_email})
                  </p>
                  <p className="mb-1">
                    <strong>Date:</strong> {booking.date}, <strong>Time:</strong> {booking.time}
                  </p>
                  <p className="mb-1">
                    <strong>Note:</strong> {booking.note || 'None'}
                  </p>
                  <p>
                    <strong>Status:</strong> <span className={`badge bg-${getStatusColor(booking.status)}`}>{booking.status}</span>
                  </p>
                </div>
                {booking.status === 'pending' && (
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm" onClick={() => updateStatus(booking.id, 'accepted')}>Accept</button>
                    <button className="btn btn-danger btn-sm" onClick={() => updateStatus(booking.id, 'declined')}>Decline</button>
                  </div>
                )}
                {booking.status === 'accepted' && (
                  <button className="btn btn-primary btn-sm" onClick={() => updateStatus(booking.id, 'finished')}>Mark Finished</button>
                )}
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
