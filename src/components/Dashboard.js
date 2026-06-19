import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ applications, onSelectApplication, onAddApplication }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    jobRole: '',
    location: '',
    status: 'applied',
    applicationSource: 'LinkedIn',
    salary: '',
    notes: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.company.trim() && formData.jobRole.trim()) {
      onAddApplication(formData);
      setFormData({
        company: '',
        jobRole: '',
        location: '',
        status: 'applied',
        applicationSource: 'LinkedIn',
        salary: '',
        notes: '',
      });
      setShowAddForm(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      applied: '#3b82f6',
      interview: '#f59e0b',
      offer: '#10b981',
      rejected: '#ef4444',
    };
    return <span className="status-badge" style={{ backgroundColor: colors[status] }}>{status}</span>;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Your Job Applications</h2>
        <button className="btn-add" onClick={() => setShowAddForm(!showAddForm)}>
          + Add Application
        </button>
      </div>

      {showAddForm && (
        <form className="add-application-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="jobRole"
              placeholder="Job Role"
              value={formData.jobRole}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-row">
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="salary"
              placeholder="Salary (optional)"
              value={formData.salary}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-row">
            <select name="status" value={formData.status} onChange={handleInputChange}>
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
            <select name="applicationSource" value={formData.applicationSource} onChange={handleInputChange}>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Naukri">Naukri</option>
              <option value="Company Career Portal">Company Career Portal</option>
              <option value="Gmail">Gmail</option>
              <option value="Referral">Referral</option>
            </select>
          </div>
          <textarea
            name="notes"
            placeholder="Additional notes (optional)"
            value={formData.notes}
            onChange={handleInputChange}
            rows="3"
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">Add Application</button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="applications-grid">
        {applications.length === 0 ? (
          <div className="empty-state">
            <p>No applications yet. Click "Add Application" to get started!</p>
          </div>
        ) : (
          applications.map(app => (
            <div key={app.id} className="application-card" onClick={() => onSelectApplication(app)}>
              <div className="card-header">
                <h3>{app.company}</h3>
                {getStatusBadge(app.status)}
              </div>
              <p className="job-role">{app.jobRole}</p>
              <p className="location">📍 {app.location}</p>
              <div className="card-footer">
                <span className="source">{app.applicationSource}</span>
                <span className="date">
                  {new Date(app.appliedDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
