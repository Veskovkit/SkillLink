import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard';
import './Home.css';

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
    
    <div className="home-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Tutoring">Tutoring</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Babysitting">Babysitting</option>
          <option value="Fitness">Fitness</option>
        </select>
        <button className="btn search-btn" onClick={handleSearch}>Search</button>
        <button className="btn reset-btn" onClick={handleReset}>Reset</button> 
      </div>

      <h2>Available Local Services</h2>

      <div className="listings-grid">
        {listings.length > 0 ? (
          listings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        ) : (
          <p className="empty-message">No listings match your criteria.</p>
        )}
      </div>
    </div>
  );
}
