import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard';


export default function Home() {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/listings/all')
      .then(res => setListings(res.data))
      .catch(err => console.error('Error loading listings:', err));
  }, []);

  const handleSearch = () => {
    axios.get('http://88.200.63.148:5188/api/listings/search', {
      params: { category, q: search }
    })
      .then(res => setListings(res.data))
      .catch(err => console.error("Search failed", err));
  };
  const handleReset = () => {
    setSearch('');
    setCategory('');
    axios.get('http://88.200.63.148:5188/api/listings/all')
      .then(res => setListings(res.data))
      .catch(err => console.error("Reset failed", err));
  };

  return (

    <div className="home-page">

      <div
        className="cta-section text-white py-5 mb-4 shadow-sm rounded-3"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${require('../category-images/bg-cta.png')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container text-center">
          <h1 data-aos="zoom-in" className="display-5 fw-bold">Find Trusted Local Services</h1>
          <p data-aos="fade-up" data-aos-delay="200"className="lead mb-4">
            Browse, book, and post services in your area with SkillLink — your community's marketplace.
          </p>
        </div>
      </div>


      <div className="container my-4">
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label htmlFor="search" className="form-label">Search</label>
            <input
              type="text"
              id="search"
              className="form-control"
              placeholder="Search services..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label htmlFor="category" className="form-label">Category</label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Tutoring">Tutoring</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Babysitting">Babysitting</option>
              <option value="Fitness">Fitness</option>
            </select>
          </div>
          <div className="col-md-auto d-flex gap-2">
            <button className="btn btn-primary" onClick={handleSearch}>Search</button>
            <button className="btn btn-secondary" onClick={handleReset}>Reset</button>
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <h2 className="mb-4">Available Local Services</h2>
        <div className="row g-4">
          {listings.length > 0 ? (
            listings.map(listing => (
              <div key={listing.id} className="col-md-4">
                <ListingCard listing={listing} />
              </div>
            ))
          ) : (
            <p className="text-muted">No listings match your filters.</p>
          )}
        </div>
      </div>

    </div>
  );

}
