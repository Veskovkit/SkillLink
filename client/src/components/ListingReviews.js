import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ListingReviews({ listingId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get(`http://88.200.63.148:5188/api/reviews/listing/${listingId}`)
      .then(res => setReviews(res.data.reviews))
      .catch(err => console.error("Failed to fetch reviews", err));
  }, [listingId]);

  return (
    <div className="mt-5">
      <h4 className="mb-3">Reviews</h4>
      {reviews.length === 0 ? (
        <p className="text-muted">No reviews yet for this listing.</p>
      ) : (
        reviews.map((review, idx) => (
          <div key={idx} className="d-flex align-items-start mb-4 border-bottom pb-3">
                <img
                    src={
                        review.profile_picture
                            ? `http://88.200.63.148:5188/uploads/${review.profile_picture}`
                            : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                    }
                    alt="Profile"
                    className="rounded-circle me-3"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                />
            <div>
              <div className="d-flex align-items-center gap-2">
                <strong>{review.name} {review.last_name}</strong>
                <span className="text-warning">
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </span>
              </div>
              <p className="mb-0 mt-1">{review.comment}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
