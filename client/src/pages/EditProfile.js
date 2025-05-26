import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function EditProfile() {
  const [form, setForm] = useState({
    name: '',
    last_name: '',
    contact: '',
    profile_picture: ''
  });
  const navigate = useNavigate();


  const [previewImage, setPreviewImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

 useEffect(() => {
  axios.get('http://88.200.63.148:5188/api/users/session', { withCredentials: true })
    .then(res => {
      if (!res.data.logged_in) {
        navigate('/login');
        return;
      }

      const user = res.data;

      setForm({
        name: user.user_name || '',
        last_name: user.last_name || '',
        contact: user.contact || '',
        profile_picture: user.profile_picture || ''
      });

      if (user.profile_picture) {
        setPreviewImage(`http://88.200.63.148:5188/uploads/${user.profile_picture}`);
      }
    })
    .catch(err => {
      console.error('Failed to load user data', err);
      navigate('/login'); 
    });
}, [navigate]);



  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = e => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Upload image if changed
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);

        const imgRes = await axios.post('http://88.200.63.148:5188/api/users/upload-profile-image', formData, {
          withCredentials: true,
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        form.profile_picture = imgRes.data.filename;
      }

      // Update profile fields
      await axios.post('http://88.200.63.148:5188/api/users/update-profile', form, { withCredentials: true });
      setMessage('Profile updated successfully!');
      window.location.reload();

    } catch (err) {
      console.error(err);
      setMessage('Update failed.');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">Edit Profile</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit} className="d-grid gap-3">
        <div className="text-center">
          {previewImage && (
            <img
              src={previewImage}
              alt="Profile Preview"
              className="rounded-circle mb-3"
              style={{ width: '120px', height: '120px', objectFit: 'cover' }}
            />
          )}
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        <div>
          <label className="form-label">First Name</label>
          <input
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="form-label">Last Name</label>
          <input
            className="form-control"
            name="last_name"
            value={form.last_name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="form-label">Contact Info</label>
          <input
            className="form-control"
            name="contact"
            value={form.contact}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-primary w-100 mt-3" type="submit">Save Changes</button>
      </form>
    </div>
  );
}
