import React, { useState } from 'react';
import './ApplicationDetails.css';

const ApplicationDetails = ({ application, onUpdate, onDelete, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(application);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      onDelete(application.id);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: '#3b82f6',
      interview: '#f59e0b',
      offer: '#10b981',
      rejected: '#ef4444',
    };
    return colors[status];
  };

  return (
    <div className="application-details">
      <button className="btn-back" onClick={onBack}>← Back</button>

      <div className="details-header">
        <div>
          <h1>{formData.company}</h1>
          <p className="job-role">{formData.jobRole}</p>
        </div>
        <div className="header-actions">
          <button
            className="btn-edit"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? '✕ Cancel' : '✏️ Edit'}
          </button>
          <button className="btn-delete" onClick={handleDelete}>🗑️ Delete</button>
        </div>
      </div>

      <div className="details-content">
        {isEditing ? (
          <form className="edit-form">
            <div className="form-section">
              <h3>Basic Information</h3>
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Job Role</label>
                  <input
                    type="text"
                    name="jobRole"
                    value={formData.jobRole}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Salary</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Application Status</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Application Source</label>
                  <select
                    name="applicationSource"
                    value={formData.applicationSource}
                    onChange={handleInputChange}
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Naukri">Naukri</option>
                    <option value="Company Career Portal">Company Career Portal</option>
                    <option value="Gmail">Gmail</option>
                    <option value="Referral">Referral</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Contact Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Recruiter Name</label>
                  <input
                    type="text"
                    name="recruiterName"
                    value={formData.recruiterName || ''}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Recruiter Email</label>
                  <input
                    type="email"
                    name="recruiterEmail"
                    value={formData.recruiterEmail || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Notes</h3>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-primary" onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="details-view">
            <div className="info-section">
              <h3>Application Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Status</label>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(formData.status) }}
                  >
                    {formData.status}
                  </span>
                </div>
                <div className="info-item">
                  <label>Location</label>
                  <span>📍 {formData.location}</span>
                </div>
                <div className="info-item">
                  <label>Salary</label>
                  <span>{formData.salary || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <label>Application Source</label>
                  <span>{formData.applicationSource}</span>
                </div>
                <div className="info-item">
                  <label>Applied Date</label>
                  <span>{new Date(formData.appliedDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {(formData.recruiterName || formData.recruiterEmail) && (
              <div className="info-section">
                <h3>Recruiter Information</h3>
                <div className="info-grid">
                  {formData.recruiterName && (
                    <div className="info-item">
                      <label>Name</label>
                      <span>👤 {formData.recruiterName}</span>
                    </div>
                  )}
                  {formData.recruiterEmail && (
                    <div className="info-item">
                      <label>Email</label>
                      <a href={`mailto:${formData.recruiterEmail}`}>{formData.recruiterEmail}</a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {formData.interviewDates && formData.interviewDates.length > 0 && (
              <div className="info-section">
                <h3>Interview Scheduled</h3>
                <ul className="interview-list">
                  {formData.interviewDates.map((date, idx) => (
                    <li key={idx}>
                      📅 {new Date(date).toLocaleDateString()} {new Date(date).toLocaleTimeString()}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {formData.offerDetails && (
              <div className="info-section">
                <h3>Offer Details</h3>
                <div className="offer-details">
                  <div className="offer-item">
                    <span>Base Salary:</span>
                    <strong>${formData.offerDetails.baseSalary.toLocaleString()}</strong>
                  </div>
                  <div className="offer-item">
                    <span>Bonus:</span>
                    <strong>${formData.offerDetails.bonus.toLocaleString()}</strong>
                  </div>
                  <div className="offer-item">
                    <span>Sign-on Bonus:</span>
                    <strong>${formData.offerDetails.signOn.toLocaleString()}</strong>
                  </div>
                  <div className="offer-item">
                    <span>Equity:</span>
                    <strong>{formData.offerDetails.equity}</strong>
                  </div>
                </div>
              </div>
            )}

            {formData.notes && (
              <div className="info-section">
                <h3>Notes</h3>
                <p>{formData.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationDetails;
