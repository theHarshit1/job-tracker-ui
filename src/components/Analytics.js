import React from 'react';
import './Analytics.css';

const Analytics = ({ applications }) => {
  const calculateStats = () => {
    const total = applications.length;
    const byStatus = {
      applied: applications.filter(a => a.status === 'applied').length,
      interview: applications.filter(a => a.status === 'interview').length,
      offer: applications.filter(a => a.status === 'offer').length,
      rejected: applications.filter(a => a.status === 'rejected').length,
    };

    const successRate = total > 0 ? ((byStatus.offer / total) * 100).toFixed(1) : 0;
    const conversionRate = total > 0 ? (((byStatus.interview + byStatus.offer) / total) * 100).toFixed(1) : 0;

    const bySource = {};
    applications.forEach(app => {
      bySource[app.applicationSource] = (bySource[app.applicationSource] || 0) + 1;
    });

    const avgDaysToInterview = () => {
      const interviews = applications
        .filter(a => a.status === 'interview' || a.status === 'offer')
        .map(a => {
          const applied = new Date(a.appliedDate);
          const now = new Date();
          return Math.floor((now - applied) / (1000 * 60 * 60 * 24));
        });
      return interviews.length > 0 ? (interviews.reduce((a, b) => a + b, 0) / interviews.length).toFixed(0) : 0;
    };

    return { total, byStatus, successRate, conversionRate, bySource, avgDaysToInterview: avgDaysToInterview() };
  };

  const stats = calculateStats();

  const StatCard = ({ icon, label, value, color }) => (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="analytics">
      <h2>Job Search Analytics</h2>

      <div className="metrics-grid">
        <StatCard icon="📝" label="Total Applications" value={stats.total} color="#3b82f6" />
        <StatCard icon="🎯" label="Success Rate" value={`${stats.successRate}%`} color="#10b981" />
        <StatCard icon="📈" label="Conversion Rate" value={`${stats.conversionRate}%`} color="#f59e0b" />
        <StatCard icon="⏱️" label="Avg Days to Interview" value={stats.avgDaysToInterview} color="#8b5cf6" />
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h3>Applications by Status</h3>
          <div className="status-breakdown">
            {Object.entries(stats.byStatus).map(([status, count]) => {
              const colors = {
                applied: '#3b82f6',
                interview: '#f59e0b',
                offer: '#10b981',
                rejected: '#ef4444',
              };
              const percentage = stats.total > 0 ? ((count / stats.total) * 100).toFixed(0) : 0;
              return (
                <div key={status} className="status-item">
                  <div className="status-label">
                    <span
                      className="status-dot"
                      style={{ backgroundColor: colors[status] }}
                    />
                    <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: colors[status],
                      }}
                    />
                  </div>
                  <span className="count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="chart-card">
          <h3>Applications by Source</h3>
          <div className="source-breakdown">
            {Object.entries(stats.bySource)
              .sort((a, b) => b[1] - a[1])
              .map(([source, count]) => (
                <div key={source} className="source-item">
                  <span className="source-name">{source}</span>
                  <span className="source-count">{count}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
