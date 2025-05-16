import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard';
import './Home.css';

export default function Home() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/listings/all')
      .then(res => setListings(res.data))
      .catch(err => console.error('Error loading listings:', err));
  }, []);

  return (
    <div className="home-container">
      <h2>Available Local Services</h2>
      <div className="listings-grid">
        {listings.map(listing => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
