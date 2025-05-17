import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Navbar.css';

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
    <nav className="navbar">
      <div className="left">
        <Link to="/">Home</Link>
        {session.logged_in && (
          <Link to="/create-listing" style={{ marginLeft: '15px' }}>Post a Service</Link>
        )}
      </div>
      <div className="right">
        {!session.logged_in ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span className="user">👤 {session.user_name}</span>
            {session.role === 'admin' && (
                <Link to="/admin/reports" className="admin-btn">Admin Panel</Link>)}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
