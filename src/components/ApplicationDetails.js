import React, { useEffect, useState } from 'react';
import './ApplicationDetails.css';

const toDateInputValue = (value) => (value ? String(value).slice(0, 10) : '');
const toDateTimeInputValue = (value) => (value ? String(value).slice(0, 16) : '');

const ApplicationDetails = ({ application, onUpdate, onDelete, onBack, isSaving }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(application);

  useEffect(() => {
    setFormData(application);
  }, [application]);

  const handleInputChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async () => {
    try {
      const savedApp = await onUpdate(formData);
      setFormData(savedApp);
      setIsEditing(false);
    } catch {
      // The app shell displays the API error banner.
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await onDelete(application.id);
      } catch {
        // The app shell displays the API error banner.
      }
    }
  };

  const handleCancel = () => {
    setFormData(application);
    setIsEditing(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: '#3b82f6',
      screening: '#8b5cf6',
      interview: '#f59e0b',
      offer: '#10b981',
      rejected: '#ef4444',
    };

    return colors[status];
  };

  return (
    <div className="application-details">
      <button className="btn-back" onClick={onBack}>Back</button>

      <div className="details-header">
        <div>
          <h1>{formData.company}</h1>
          <p className="job-role">{formData.jobRole}</p>
        </div>
        <div className="header-actions">
          <button
            className="btn-edit"
            onClick={isEditing ? handleCancel : () => setIsEditing(true)}
            disabled={isSaving}
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button className="btn-delete" onClick={handleDelete} disabled={isSaving}>
            Delete
          </button>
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
                  required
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
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Applied Date</label>
                  <input
                    type="date"
                    name="appliedDate"
                    value={toDateInputValue(formData.appliedDate)}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Currency</label>
                  <select name="currency" value={formData.currency || 'INR'} onChange={handleInputChange}>
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Salary Minimum</label>
                  <input
                    type="number"
                    name="salaryMin"
                    value={formData.salaryMin || ''}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Salary Maximum</label>
                  <input
                    type="number"
                    name="salaryMax"
                    value={formData.salaryMax || ''}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Application Status</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="applied">Applied</option>
                    <option value="screening">Screening</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Application Source</label>
                  <input
                    type="text"
                    name="applicationSource"
                    value={formData.applicationSource || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Recruiter Information</h3>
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
              <div className="form-row">
                <div className="form-group">
                  <label>Recruiter Phone</label>
                  <input
                    type="text"
                    name="recruiterPhoneNumber"
                    value={formData.recruiterPhoneNumber || ''}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Recruiter LinkedIn</label>
                  <input
                    type="url"
                    name="recruiterLinkedinProfile"
                    value={formData.recruiterLinkedinProfile || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Interview Schedule</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Interview Date and Time</label>
                  <input
                    type="datetime-local"
                    name="interviewDateTime"
                    value={toDateTimeInputValue(formData.interviewDateTime)}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Interview Type</label>
                  <select name="interviewType" value={formData.interviewType || 'TECHNICAL_ROUND'} onChange={handleInputChange}>
                    <option value="HR_ROUND">HR Round</option>
                    <option value="TECHNICAL_ROUND">Technical Round</option>
                    <option value="MANAGERIAL_ROUND">Managerial Round</option>
                    <option value="CLIENT_ROUND">Client Round</option>
                    <option value="FINAL_ROUND">Final Round</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Interview Notes</label>
                <textarea
                  name="interviewNotes"
                  value={formData.interviewNotes || ''}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              <label className="checkbox-field">
                <input
                  type="checkbox"
                  name="interviewReminderEnabled"
                  checked={Boolean(formData.interviewReminderEnabled)}
                  onChange={handleInputChange}
                />
                Reminder enabled
              </label>
            </div>

            <div className="form-section">
              <h3>Notes</h3>
              <textarea
                name="notes"
                value={formData.notes || ''}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-primary" onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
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
                  <span>{formData.location || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <label>Salary</label>
                  <span>{formData.salary || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <label>Application Source</label>
                  <span>{formData.applicationSource || 'Not specified'}</span>
                </div>
                <div className="info-item">
                  <label>Applied Date</label>
                  <span>{formData.appliedDate ? new Date(formData.appliedDate).toLocaleDateString() : 'No date'}</span>
                </div>
              </div>
            </div>

            {(formData.recruiterName || formData.recruiterEmail || formData.recruiterPhoneNumber) && (
              <div className="info-section">
                <h3>Recruiter Information</h3>
                <div className="info-grid">
                  {formData.recruiterName && (
                    <div className="info-item">
                      <label>Name</label>
                      <span>{formData.recruiterName}</span>
                    </div>
                  )}
                  {formData.recruiterEmail && (
                    <div className="info-item">
                      <label>Email</label>
                      <a href={`mailto:${formData.recruiterEmail}`}>{formData.recruiterEmail}</a>
                    </div>
                  )}
                  {formData.recruiterPhoneNumber && (
                    <div className="info-item">
                      <label>Phone</label>
                      <span>{formData.recruiterPhoneNumber}</span>
                    </div>
                  )}
                  {formData.recruiterLinkedinProfile && (
                    <div className="info-item">
                      <label>LinkedIn</label>
                      <a href={formData.recruiterLinkedinProfile} target="_blank" rel="noreferrer">
                        Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {formData.interviews && formData.interviews.length > 0 && (
              <div className="info-section">
                <h3>Interview Scheduled</h3>
                <ul className="interview-list">
                  {formData.interviews.map((interview) => (
                    <li key={interview.id}>
                      {new Date(interview.interviewDateTime).toLocaleString()} - {interview.interviewType?.replaceAll('_', ' ')}
                    </li>
                  ))}
                </ul>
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
