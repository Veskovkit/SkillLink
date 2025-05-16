import React from 'react';
import './ListingCard.css';
import { Link } from 'react-router-dom';

export default function ListingCard({ listing }) {
  return (
    <div className="listing-card">
      <h3>{listing.title}</h3>
      <p>{listing.description}</p>
      <p><strong>Price:</strong> ${listing.price}</p>
      <p><strong>Category:</strong> {listing.category}</p>
      <p><strong>Location:</strong> {listing.location}</p>
      <p><em>Posted by: {listing.owner_name}</em></p>
      <Link to={`/listing/${listing.id}`}>View Details</Link>

    </div>
  );
}
