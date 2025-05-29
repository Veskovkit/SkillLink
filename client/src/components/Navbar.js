import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Navbar() {
  const [session, setSession] = useState({ logged_in: false, user_name: '' });
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/users/session', { withCredentials: true })
      .then(res => {
        setSession(res.data);
      })
      .catch(err => console.error("Session fetch error", err));
  }, []);

  const handleLogout = () => {
    axios.get('http://88.200.63.148:5188/api/users/logout', { withCredentials: true })
      .then(() => {
        setSession({ logged_in: false, user_name: '' });
        window.location.reload();
      });
  };
  const toggleDropdown = () => setDropdownOpen(prev => !prev);
  const closeDropdown = () => setDropdownOpen(false);

  const profileImage = session.profile_picture
    ? `http://88.200.63.148:5188/uploads/${session.profile_picture}`
    : 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

  return (
    <nav className="navbar navbar-light bg-light px-4 d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-4">
        <Link className="navbar-brand" to="/">SkillLink</Link>
        {session.logged_in && (
          <Link className="btn btn-outline-primary btn-sm me-2" to="/create-listing">Create Listing</Link>
        )}
      </div>

      <div className="d-flex align-items-center gap-3">
        {!session.logged_in ? (
          <>
            <Link className="btn btn-outline-primary btn-sm" to="/login">Login</Link>
            <Link className="btn btn-outline-secondary btn-sm" to="/register">Register</Link>
          </>
        ) : (
          <>
          <div className="position-relative">
            <div
              className="user-dropdown-trigger d-flex align-items-center gap-2"
              onClick={toggleDropdown}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={profileImage}
                alt="Profile"
                className="rounded-circle"
                style={{ width: '35px', height: '35px', objectFit: 'cover' }}
              />
              <span className="fw-semibold">{session.user_name}</span>
            </div>

            {dropdownOpen && (
              <div className="user-dropdown position-absolute end-0 mt-2 p-2 shadow bg-white rounded">
                <Link to="/edit-profile" className="dropdown-item" onClick={closeDropdown}>Edit Profile</Link>
                <Link className="dropdown-item" to="/my-requests" onClick={closeDropdown}>My Requests</Link>
                <Link className="dropdown-item" to="/my-bookings" onClick={closeDropdown}>My Bookings</Link>
                <button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>

            {session.role === 'admin' && (
              <Link className="btn btn-outline-warning btn-sm" to="/admin/reports">
                Admin Panel
              </Link>
            )}
          </>
        )}
      </div>
    </nav>
  );
}