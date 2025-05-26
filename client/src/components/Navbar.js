import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';


export default function Navbar() {
  const [session, setSession] = useState({ logged_in: false, user_name: '' });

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
            <span className="text-dark align-items-center gap-2"><FaUser className="text-info"/> {session.user_name}</span>
            {session.role === 'admin' && (
              <Link className="btn btn-outline-warning btn-sm" to="/admin/reports">
                Admin Panel
              </Link>
            )}
            <button className="btn btn-outline-dark btn-sm" onClick={handleLogout}>Logout</button>
            <Link to="/edit-profile" className="dropdown-item">Edit Profile</Link>
          </>
        )}
      </div>
    </nav>
  );
}