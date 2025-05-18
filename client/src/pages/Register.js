import React, { useState } from 'react';
import axios from 'axios';

function Register() {

  const [form, setForm] = useState({
    name: '',
    last_name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://88.200.63.148:5188/api/users/register',
        form,
        { withCredentials: true }
      );
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Error during registration");
    }
  };

  return (
  <div className="container mt-5" style={{ maxWidth: "500px" }}>
    <h2 className="mb-4">Register</h2>
    {message && <div className="alert alert-info">{message}</div>}

    <form onSubmit={handleSubmit} className="d-grid gap-3">
      <div>
        <label className="form-label">First Name</label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label className="form-label">Last Name</label>
        <input
          type="text"
          name="last_name"
          className="form-control"
          value={form.last_name}
          onChange={handleChange}
          required
        />
      </div>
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
      <button type="submit" className="btn btn-primary w-100">Register</button>
    </form>
  </div>
);

}
export default Register;
