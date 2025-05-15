import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';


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
    <div className='auth-form-container'>
      <h2>Register</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="First Name" onChange={handleChange} required />
        <input name="last_name" placeholder="Last Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default Register;
