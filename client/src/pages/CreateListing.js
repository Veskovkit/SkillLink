import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreateListing.css';


function CreateListing() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    location: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/users/session', { withCredentials: true })
      .then(res => {
        if (!res.data.logged_in) {
          navigate('/login');
        } 
      });
  }, [navigate]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://88.200.63.148:5188/api/listings/create', form, {
        withCredentials: true
      });
      alert(res.data.message);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create listing");
    }
  };

  return (
    <div className='create-listing-container'>
      <h2>Create a New Listing</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />
        <select name="category" onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Tutoring">Tutoring</option>
          <option value="Babysitting">Babysitting</option>
          <option value="Fitness">Fitness</option>
        </select>
        <input name="price" type="number" step="0.01" placeholder="Price" onChange={handleChange} required />
        <input name="location" placeholder="Location" onChange={handleChange} required />
        <button type="submit">Create Listing</button>
      </form>
    </div>
  );
}

export default CreateListing
