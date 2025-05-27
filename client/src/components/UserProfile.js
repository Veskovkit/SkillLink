import React from 'react';
export default function UserProfile({ user }) {
  if (!user) return null;

  const imageUrl = user.profile_picture
    ? `http://88.200.63.148:5188/uploads/${user.profile_picture}`
    : 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

  return (
    <div className="user-profile-polished card mx-auto p-4 mt-5 shadow-sm text-center">
      <h5 className="mb-4 text-primary">Posted by</h5>
      <img
        src={imageUrl}
        alt="User"
        className="rounded-circle mb-3"
        style={{ width: '120px', height: '120px', objectFit: 'cover', border: '3px solid #eaeaea' }}
      />
      <h6>{user.name} {user.last_name}</h6>
      <p className="text-muted small mb-1">{user.contact}</p>
    </div>
  );
}
