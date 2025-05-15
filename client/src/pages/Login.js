import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';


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
    <div className='auth-form-container'>
      <h2>Login</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
export default Login;