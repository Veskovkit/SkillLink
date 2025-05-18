import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminReports.css';

export default function AdminReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios.get('http://88.200.63.148:5188/api/users/session', { withCredentials: true })
      .then(res => {
        if (res.data.role !== 'admin') {
          alert("Access denied");
          window.location.href = '/';
        } else {
          fetchReports();
        }
      });
  }, []);

  const fetchReports = () => {
    axios.get('http://88.200.63.148:5188/api/reports', { withCredentials: true })
      .then(res => setReports(res.data))
      .catch(err => console.error("Report fetch error", err));
  };

  const resolveReport = (id) => {
    axios.delete(`http://88.200.63.148:5188/api/reports/${id}`, { withCredentials: true })
      .then(() => {
        alert("Report resolved");
        setReports(reports.filter(r => r.id !== id));
      })
      .catch(err => alert("Failed to resolve report"));
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Reported Listings</h2>
      {reports.length === 0 ? (
        <p className="text-muted">No reports at the moment.</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>Reporter</th>
              <th>Reporter ID</th>
              <th>Listing</th>
              <th>Reason</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report.id}>
                <td>{report.reporter_name}</td>
                <td>{report.reporter_id}</td>
                <td>{report.listing_title}</td>
                <td>{report.reason}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => resolveReport(report.id)}>Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>

  );
}
