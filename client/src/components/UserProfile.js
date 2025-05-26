import React from 'react';
export default function UserProfile({ user }) {
  if (!user) return null;

  const imageUrl = user.profile_picture
    ? `http://88.200.63.148:5188/uploads/${user.profile_picture}`
    : 'https://via.placeholder.com/120?text=No+Image';

  return (
    <div className="user-profile-card card text-center p-4 shadow-sm">
      <img
        src={imageUrl}
        alt="User"
        className="rounded-circle mx-auto mb-3"
        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
      />
      <h5>{user.name} {user.last_name}</h5>
      <p className="text-muted small mb-0">{user.contact}</p>
    </div>
  );
}
