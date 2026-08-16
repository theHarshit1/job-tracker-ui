import React, { useState } from 'react';
import './Dashboard.css';

const defaultFormData = {
  company: '',
  jobRole: '',
  location: '',
  status: 'applied',
  applicationSource: 'LinkedIn',
  appliedDate: new Date().toISOString().slice(0, 10),
  salaryMin: '',
  salaryMax: '',
  currency: 'INR',
  notes: '',
  recruiterName: '',
  recruiterEmail: '',
  recruiterPhoneNumber: '',
  recruiterLinkedinProfile: '',
  interviewDateTime: '',
  interviewType: 'TECHNICAL_ROUND',
  interviewNotes: '',
  interviewReminderEnabled: true,
};

const Dashboard = ({
  applications,
  onSelectApplication,
  onAddApplication,
  isLoading,
  isSaving,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState(defaultFormData);

  const handleInputChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.jobRole.trim()) {
      return;
    }

    try {
      await onAddApplication(formData);
      setFormData(defaultFormData);
      setShowAddForm(false);
    } catch {
      // The app shell displays the API error banner.
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      applied: '#3b82f6',
      screening: '#8b5cf6',
      interview: '#f59e0b',
      offer: '#10b981',
      rejected: '#ef4444',
    };

    return (
      <span className="status-badge" style={{ backgroundColor: colors[status] }}>
        {status}
      </span>
    );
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
          <h3>Application</h3>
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
              type="date"
              name="appliedDate"
              value={formData.appliedDate}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <select name="status" value={formData.status} onChange={handleInputChange}>
              <option value="applied">Applied</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
            <input
              type="text"
              name="applicationSource"
              placeholder="Application Source"
              value={formData.applicationSource}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <input
              type="number"
              name="salaryMin"
              placeholder="Salary minimum"
              value={formData.salaryMin}
              onChange={handleInputChange}
              min="0"
            />
            <input
              type="number"
              name="salaryMax"
              placeholder="Salary maximum"
              value={formData.salaryMax}
              onChange={handleInputChange}
              min="0"
            />
          </div>

          <div className="form-row">
            <select name="currency" value={formData.currency} onChange={handleInputChange}>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
            <span />
          </div>

          <textarea
            name="notes"
            placeholder="Additional notes (optional)"
            value={formData.notes}
            onChange={handleInputChange}
            rows="3"
          />

          <h3>Recruiter</h3>
          <div className="form-row">
            <input
              type="text"
              name="recruiterName"
              placeholder="Recruiter name"
              value={formData.recruiterName}
              onChange={handleInputChange}
            />
            <input
              type="email"
              name="recruiterEmail"
              placeholder="Recruiter email"
              value={formData.recruiterEmail}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="recruiterPhoneNumber"
              placeholder="Recruiter phone"
              value={formData.recruiterPhoneNumber}
              onChange={handleInputChange}
            />
            <input
              type="url"
              name="recruiterLinkedinProfile"
              placeholder="Recruiter LinkedIn"
              value={formData.recruiterLinkedinProfile}
              onChange={handleInputChange}
            />
          </div>

          <h3>Interview</h3>
          <div className="form-row">
            <input
              type="datetime-local"
              name="interviewDateTime"
              value={formData.interviewDateTime}
              onChange={handleInputChange}
            />
            <select name="interviewType" value={formData.interviewType} onChange={handleInputChange}>
              <option value="HR_ROUND">HR Round</option>
              <option value="TECHNICAL_ROUND">Technical Round</option>
              <option value="MANAGERIAL_ROUND">Managerial Round</option>
              <option value="CLIENT_ROUND">Client Round</option>
              <option value="FINAL_ROUND">Final Round</option>
            </select>
          </div>

          <textarea
            name="interviewNotes"
            placeholder="Interview notes (optional)"
            value={formData.interviewNotes}
            onChange={handleInputChange}
            rows="2"
          />
          <label className="checkbox-field">
            <input
              type="checkbox"
              name="interviewReminderEnabled"
              checked={formData.interviewReminderEnabled}
              onChange={handleInputChange}
            />
            Reminder enabled
          </label>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={isSaving}>
              {isSaving ? 'Adding...' : 'Add Application'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowAddForm(false)}
              disabled={isSaving}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="applications-grid">
        {isLoading ? (
          <div className="empty-state">
            <p>Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="empty-state">
            <p>No applications yet. Click "Add Application" to get started.</p>
          </div>
        ) : (
          applications.map(app => (
            <div key={app.id} className="application-card" onClick={() => onSelectApplication(app)}>
              <div className="card-header">
                <h3>{app.company}</h3>
                {getStatusBadge(app.status)}
              </div>
              <p className="job-role">{app.jobRole}</p>
              <p className="location">Location: {app.location || 'Not specified'}</p>
              <div className="card-footer">
                <span className="source">{app.applicationSource || 'Unknown source'}</span>
                <span className="date">
                  {app.appliedDate ? new Date(app.appliedDate).toLocaleDateString() : 'No date'}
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
