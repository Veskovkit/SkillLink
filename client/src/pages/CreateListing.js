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
    <div className="container mt-5">
      <h2 className="mb-4">Create New Listing</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Title</label>
          <input type="text" className="form-control" name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Category</label>
          <select name="category" className="form-select" value={form.category} onChange={handleChange} required>
            <option value="">Select category</option>
            <option value="Tutoring">Tutoring</option>
            <option value="Plumbing">Plumbing</option>
            <option value="Babysitting">Babysitting</option>
            <option value="Fitness">Fitness</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea name="description" className="form-control" value={form.description} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Price</label>
          <input type="number" className="form-control" name="price" value={form.price} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Location</label>
          <input type="text" className="form-control" name="location" value={form.location} onChange={handleChange} required />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Create Listing</button>
        </div>
      </form>
    </div>

  );
}

export default CreateListing
