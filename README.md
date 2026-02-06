# SkillLink

> **Find trusted local services.** A community marketplace where people browse, book, and offer services in their area.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

---

## 🎬 Demo Video

See the project in action! This short demo showcases the main features and workflow.

<p align="center">
  <a href="https://youtu.be/hlNkltwoc2g" target="_blank">
    <img src="https://img.youtube.com/vi/hlNkltwoc2g/0.jpg" alt="Watch the demo video" width="640" style="border: 2px solid #4CAF50; border-radius: 8px;">
  </a>
</p>

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Browse & Search** | Discover local services with keyword search and category filters (Tutoring, Plumbing, Babysitting, Fitness) |
| **Create Listings** | Registered users can post services with title, description, price, and location |
| **Book Services** | Request bookings with preferred date, time, and custom notes |
| **Reviews & Ratings** | Leave feedback after completed bookings to build trust in the community |
| **User Profiles** | Customizable profiles with contact info and profile pictures |
| **Admin Reports** | Report inappropriate content; admins can review and manage reports |
| **Session-Based Auth** | Secure login and registration with persistent sessions |

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React 19, React Router 7, Axios, Bootstrap 5, React Icons, AOS (scroll animations) |
| **Backend** | Node.js, Express 5 |
| **Database** | MySQL (via mysql2) |
| **Auth** | express-session (server-side sessions) |
| **File Uploads** | Multer (profile pictures) |

---

## 📁 Project Structure

```
skilllink/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Navbar, ListingCard, UserProfile, etc.
│   │   ├── pages/          # Home, CreateListing, ListingDetails, etc.
│   │   └── category-images/
│   └── package.json
├── server/                 # Express backend
│   ├── DB/
│   │   └── dbConn.js       # MySQL connection & queries
│   ├── routes/             # users, listings, bookings, reviews, reports
│   ├── uploads/            # User-uploaded images
│   └── package.json
└── README.md
```