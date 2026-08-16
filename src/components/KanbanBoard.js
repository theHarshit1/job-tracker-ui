import React, { useState } from 'react';
import './KanbanBoard.css';

const KanbanBoard = ({ applications, onSelectApplication, onUpdateApplication }) => {
  const [draggedApp, setDraggedApp] = useState(null);

  const statuses = ['applied', 'screening', 'interview', 'offer', 'rejected'];
  const statusLabels = {
    applied: 'Applied',
    screening: 'Screening',
    interview: 'Interview',
    offer: 'Offer',
    rejected: 'Rejected',
  };

  const getApplicationsByStatus = (status) => {
    return applications.filter(app => app.status === status);
  };

  const handleDragStart = (app) => {
    setDraggedApp(app);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (newStatus) => {
    if (draggedApp) {
      try {
        await onUpdateApplication({ ...draggedApp, status: newStatus });
      } finally {
        setDraggedApp(null);
      }
    }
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
    <div className="kanban-board">
      <h2>Job Application Pipeline</h2>
      <div className="kanban-container">
        {statuses.map(status => (
          <div key={status} className="kanban-column">
            <div
              className="column-header"
              style={{ borderLeftColor: getStatusColor(status) }}
            >
              <h3>{statusLabels[status]}</h3>
              <span className="count">{getApplicationsByStatus(status).length}</span>
            </div>
            <div
              className="kanban-cards"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(status)}
            >
              {getApplicationsByStatus(status).map(app => (
                <div
                  key={app.id}
                  className="kanban-card"
                  draggable
                  onDragStart={() => handleDragStart(app)}
                  onClick={() => onSelectApplication(app)}
                >
                  <h4>{app.company}</h4>
                  <p className="role">{app.jobRole}</p>
                  <p className="date">
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                  {app.recruiterName && (
                    <p className="recruiter">👤 {app.recruiterName}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
