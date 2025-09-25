import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Welcome to भक्तिरसामृत (Bhaktirasamrta)</h1>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Content Overview</h3>
          <p>Total Articles: 0</p>
          <p>Languages: Awadhi, Hindi, Sanskrit, English</p>
        </div>
        <div className="dashboard-card">
          <h3>Recent Activity</h3>
          <p>No recent activity</p>
        </div>
        <div className="dashboard-card">
          <h3>Quick Actions</h3>
          <button className="action-btn">Create New Article</button>
          <button className="action-btn">Upload Media</button>
        </div>
        <div className="dashboard-card">
          <h3>Statistics</h3>
          <p>Views: 0</p>
          <p>Published: 0</p>
          <p>Drafts: 0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;