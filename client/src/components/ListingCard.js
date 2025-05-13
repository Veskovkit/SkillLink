import React from 'react';
import './ListingCard.css';

export default function ListingCard({ listing }) {
  return (
    <div className="listing-card">
      <h3>{listing.title}</h3>
      <p>{listing.description}</p>
      <p><strong>Price:</strong> ${listing.price}</p>
      <p><strong>Location:</strong> {listing.location}</p>
    </div>
  );
}
