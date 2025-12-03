import React from 'react';
import { Link } from 'react-router-dom';
import './List.css';

function List({ reports }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateText = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Your Reports</h2>
        <p>{reports.length} {reports.length === 1 ? 'report' : 'reports'} found</p>
      </div>

      {reports.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>No reports yet</h3>
          <p>Upload your first candlestick chart to get started</p>
          <Link to="/upload" className="btn btn-primary">
            Upload Image
          </Link>
        </div>
      ) : (
        <div className="reports-grid">
          {reports.map((report) => (
            <Link
              key={report.id}
              to={`/report/${report.id}`}
              className="report-card"
            >
              <div className="report-image-container">
                <img
                  src={report.image}
                  alt="Chart preview"
                  className="report-image"
                />
              </div>
              <div className="report-content">
                <h3 className="report-title">
                  {report.fileName || 'Untitled Report'}
                </h3>
                <p className="report-preview">
                  {truncateText(report.analysis)}
                </p>
                <div className="report-meta">
                  <span className="report-date">
                    {formatDate(report.createdAt)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default List;

