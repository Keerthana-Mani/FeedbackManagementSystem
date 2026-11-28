import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getCompanies, getFeedback } from '../services/api.js';
import HeaderTwo from '../components/HeaderTwo';
import Footer from '../components/Footer';
import CompanyForm from '../components/CompanyForm';
import FeedbackForm from '../components/FeedbackForm';
import '../Styles/Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState('');
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const loadData = async () => {
    try {
      const [companyData, feedbackData] = await Promise.all([getCompanies(), getFeedback()]);
      setCompanies(companyData);
      setFeedbacks(feedbackData);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleRefresh = async () => {
    await loadData();
  };

  return (
    <div className="dashboard-page">
      <HeaderTwo user={user} onLogout={handleLogout} />
      <div className="dashboard-main">
        <div className="dashboard-intro">
          <div>
            <p className="dashboard-welcome">Feedback Management</p>
            <h1>Welcome back, {user?.name || 'User'}!</h1>
            <p className="dashboard-subtitle">
              Use the dashboard to manage company visits and submit student feedback.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="action-button" onClick={() => setShowCompanyForm((prev) => !prev)}>
              {showCompanyForm ? 'Hide Company Form' : 'Add Company'}
            </button>
            <button className="action-button secondary" onClick={() => setShowFeedbackForm((prev) => !prev)}>
              {showFeedbackForm ? 'Hide Feedback Form' : 'Add Feedback'}
            </button>
            <button className="action-button tertiary" onClick={handleRefresh}>
              Refresh Data
            </button>
          </div>
        </div>

        {error && <div className="dashboard-error">{error}</div>}

        {showCompanyForm && <CompanyForm onSuccess={handleRefresh} />}
        {showFeedbackForm && <FeedbackForm onSuccess={handleRefresh} />}

        <div className="dashboard-grid">
          <div className="dashboard-card summary-card">
            <p className="card-title">Companies</p>
            <strong>{companies.length}</strong>
          </div>
          <div className="dashboard-card summary-card">
            <p className="card-title">Feedback Entries</p>
            <strong>{feedbacks.length}</strong>
          </div>
          <div className="dashboard-card summary-card">
            <p className="card-title">Pending Feedback</p>
            <strong>{feedbacks.filter((item) => item.status === 'pending').length}</strong>
          </div>
        </div>

        <div className="dashboard-lists">
          <section className="list-panel">
            <h2>Company Visits</h2>
            {companies.length === 0 ? (
              <p className="empty-state">No companies have been added yet.</p>
            ) : (
              <div className="list-table">
                <div className="table-row table-header">
                  <span>Company</span>
                  <span>Type</span>
                  <span>Status</span>
                  <span>Rounds</span>
                </div>
                {companies.map((company) => (
                  <div className="table-row" key={company._id}>
                    <span>{company.name}</span>
                    <span>{company.role || 'N/A'}</span>
                    <span>{company.status}</span>
                    <span>{company.rounds?.length || 0}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="list-panel">
            <h2>Recent Feedback</h2>
            {feedbacks.length === 0 ? (
              <p className="empty-state">No feedback submitted yet.</p>
            ) : (
              <div className="feedback-list">
                {feedbacks.slice(0, 6).map((item) => (
                  <div className="feedback-card" key={item._id}>
                    <p className="feedback-company">{item.companyName}</p>
                    <p>{item.studentEmail}</p>
                    <p>Round {item.roundNo}</p>
                    <p>Status: {item.status}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <Footer Roll={user?.role || 'Guest'} />
    </div>
  );
}
