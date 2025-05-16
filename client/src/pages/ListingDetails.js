import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './ListingDetails.css';

export default function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState([]);

  useEffect(() => {
    axios.get(`http://88.200.63.148:5188/api/listings/${id}`)
      .then(res => setListing(res.data))
      
      .catch(err => console.error("Failed to fetch listing", err));
  }, [id]);
  

  if (!listing) return <p>Loading listing...</p>;

   return (
    <div className="listing-details-container">
      <h2>{listing.title}</h2>
      <p><strong>Category:</strong> {listing.category}</p>
      <p><strong>Description:</strong> {listing.description}</p>
      <p><strong>Price:</strong> ${listing.price}</p>
      <p><strong>Location:</strong> {listing.location}</p>
      <p><strong>Posted by:</strong> {listing.owner_name}</p>
      <p><strong>Contact:</strong> {listing.contact}</p>
    </div>
  );
}
