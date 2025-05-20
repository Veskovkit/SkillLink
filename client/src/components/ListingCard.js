import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaTag, FaUser, FaDollarSign } from 'react-icons/fa';
import fitnessImg from '../category-images/fitness.jpg';
import plumbingImg from '../category-images/plumbing.jpg';
import babysittingImg from '../category-images/babysitting.jpg';
import tutoringImg from '../category-images/tutoring.jpg';

const getCategoryImage = (category) => {
  switch (category) {
    case 'Tutoring': return tutoringImg;
    case 'Plumbing': return plumbingImg;
    case 'Babysitting': return babysittingImg;
    case 'Fitness': return fitnessImg;
    default: return tutoringImg;
  }
};

export default function ListingCard({ listing }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={getCategoryImage(listing.category)}
        alt={listing.category}
        className="card-img-top"
        style={{ height: '180px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-2">{listing.title}</h5>
        <h6 className="card-subtitle mb-3 text-muted"><FaTag className="me-2" />{listing.category}</h6>

        <p className="card-text flex-grow-1">{listing.description.slice(0, 100)}...</p>

        <ul className="list-unstyled mt-3 mb-4 text-sm text-muted">
          <li className="mb-1"><FaDollarSign className="me-2 text-primary" /> ${listing.price}</li>
          <li className="mb-1"><FaMapMarkerAlt className="me-2 text-danger" /> {listing.location}</li>
          <li><FaUser className="me-2 text-info" /> {listing.owner_name} {listing.owner_lastname}</li>
        </ul>

        <Link to={`/listing/${listing.id}`} className="btn btn-outline-primary btn-sm mt-auto">
          View Details
        </Link>
      </div>
    </div>
  );
}
