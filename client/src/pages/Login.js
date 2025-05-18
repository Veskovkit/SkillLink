import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://88.200.63.148:5188/api/users/login',
        form,
        { withCredentials: true }
      )
      setMessage(res.data.message);
      window.location.href = '/';
    } catch (err) {
      setMessage("Login error");
    }
  };

  return (
  <div className="container mt-5" style={{ maxWidth: "500px" }}>
    <h2 className="mb-4">Login</h2>
    {message && <div className="alert alert-info">{message}</div>}

    <form onSubmit={handleSubmit} className="d-grid gap-3">
      <div>
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label className="form-label">Password</label>
        <input
          type="password"
          name="password"
          className="form-control"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">Login</button>
    </form>
  </div>
);

}
export default Login;