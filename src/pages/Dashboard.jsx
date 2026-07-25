import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Zap,
  LogOut,
  User,
  ShieldCheck,
  Key,
  Activity,
  Server,
  Cpu,
  Clock,
  ExternalLink,
  PlusCircle,
  FileText,
  Settings,
  BellRing,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Lock,
  Globe
} from 'lucide-react';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const sessionStr = localStorage.getItem('neoera_session');
    if (sessionStr) {
      try {
        const user = JSON.parse(sessionStr);
        setCurrentUser(user);
      } catch (e) {
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = () => {
    showToast('Signing out of NeoEra Portal...', 'info');
    setTimeout(() => {
      localStorage.removeItem('neoera_session');
      navigate('/login');
    }, 600);
  };

  const handleQuickAction = (actionName) => {
    showToast(`Action Triggered: ${actionName}`, 'success');
  };

  if (!currentUser) {
    return null; // Handled by useEffect redirect
  }

  // Extract initials for user avatar badge
  const getInitials = (name) => {
    if (!name) return 'NE';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="dashboard-container">
      {/* Background Animated Glows */}
      <div className="ambient-background">
        <div className="glow-circle glow-circle-1"></div>
        <div className="glow-circle glow-circle-2"></div>
        <div className="glow-circle glow-circle-3"></div>
      </div>
      <div className="grid-overlay"></div>

      {/* Toast Notification Banner */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            {toast.type === 'success' && <CheckCircle2 size={18} />}
            {toast.type === 'info' && <BellRing size={18} />}
            {toast.type === 'error' && <AlertCircle size={18} />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Dashboard Sticky Header / Navbar */}
      <header className="dashboard-navbar">
        <div className="navbar-brand">
          <div className="brand-icon-sm">
            <Zap size={20} />
          </div>
          <span className="brand-text-sm">NeoEra Cloud Portal</span>
        </div>

        <div className="navbar-right">
          <div className="system-status-pill">
            <div className="status-dot"></div>
            <span>All Systems Operational</span>
          </div>

          <div className="user-nav-profile">
            <div className="user-avatar">{getInitials(currentUser.name)}</div>
            <div className="user-nav-info">
              <span className="user-nav-name">{currentUser.name}</span>
              <span className="user-nav-role">{currentUser.role || 'Enterprise User'}</span>
            </div>
          </div>

          <button className="btn-logout" onClick={handleLogout} title="Sign Out">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Dashboard Main Workspace */}
      <main className="dashboard-content">
        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div>
            <div className="banner-badge">
              <ShieldCheck size={14} />
              <span>AUTHENTICATED SESSION</span>
            </div>
            <h1 className="welcome-title">
              Welcome back, <span className="gradient-text">{currentUser.name}</span> 👋
            </h1>
            <p className="welcome-subtitle">
              NeoEra Infotech Enterprise Suite • Logged in as <strong>{currentUser.email}</strong>
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => handleQuickAction('New Deployment')}
            style={{ width: 'auto', padding: '0.75rem 1.25rem' }}
          >
            <PlusCircle size={18} />
            <span>New Cloud Cluster</span>
          </button>
        </section>

        {/* Statistics Cards Row */}
        <section className="stats-grid">
          {/* Card 1 */}
          <div className="glass-card stat-card">
            <div className="stat-icon-wrapper stat-icon-cyan">
              <Key size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">12 / 15</span>
              <span className="stat-label">Active API Keys</span>
              <span className="stat-trend up">
                <TrendingUp size={12} /> +2 this week
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card stat-card">
            <div className="stat-icon-wrapper stat-icon-green">
              <ShieldCheck size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">99.8%</span>
              <span className="stat-label">Security Score</span>
              <span className="stat-trend up">
                <TrendingUp size={12} /> Top tier protection
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card stat-card">
            <div className="stat-icon-wrapper stat-icon-purple">
              <Server size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">4 Active</span>
              <span className="stat-label">Cloud Instances</span>
              <span className="stat-trend up">
                <TrendingUp size={12} /> 99.99% Uptime
              </span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="glass-card stat-card">
            <div className="stat-icon-wrapper stat-icon-blue">
              <Activity size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">1.4M reqs</span>
              <span className="stat-label">Monthly Bandwidth</span>
              <span className="stat-trend up">
                <TrendingUp size={12} /> Optimal latency
              </span>
            </div>
          </div>
        </section>

        {/* Main Grid: Left Profile Card, Right Panels */}
        <div className="dashboard-grid-layout">
          {/* Left Column: User Profile Card */}
          <aside className="glass-card profile-card">
            <div className="profile-avatar-large">{getInitials(currentUser.name)}</div>
            <h2 className="profile-name">{currentUser.name}</h2>
            <p className="profile-email">{currentUser.email}</p>
            <div className="profile-badge-role">
              <ShieldCheck size={14} />
              <span>{currentUser.role || 'Enterprise Lead'}</span>
            </div>

            <div className="profile-details-list">
              <div className="profile-detail-item">
                <span className="detail-label">
                  <Lock size={14} /> MFA Status
                </span>
                <span className="detail-value" style={{ color: '#10B981', fontWeight: '600' }}>
                  Enabled (Hardware)
                </span>
              </div>
              <div className="profile-detail-item">
                <span className="detail-label">
                  <Globe size={14} /> Region
                </span>
                <span className="detail-value">US-East (Virginia)</span>
              </div>
              <div className="profile-detail-item">
                <span className="detail-label">
                  <Clock size={14} /> Session Time
                </span>
                <span className="detail-value">
                  {currentUser.loginTime
                    ? new Date(currentUser.loginTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : 'Just now'}
                </span>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={() => handleQuickAction('Edit User Profile')}
              style={{
                marginTop: '1.5rem',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--border-card)',
                boxShadow: 'none',
                fontSize: '0.875rem'
              }}
            >
              <Settings size={16} />
              <span>Manage Profile</span>
            </button>
          </aside>

          {/* Right Column: Quick Actions & Recent Activity */}
          <div className="dashboard-panels-column">
            {/* Quick Actions Panel */}
            <section className="glass-card quick-actions-panel">
              <div className="panel-header">
                <h3 className="panel-title">
                  <Zap size={18} className="gradient-text" />
                  <span>Quick Operations</span>
                </h3>
                <span className="panel-badge">Interactive Controls</span>
              </div>

              <div className="quick-actions-grid">
                <button
                  className="action-btn"
                  onClick={() => handleQuickAction('Generate API Token')}
                >
                  <div className="action-icon">
                    <Key size={18} />
                  </div>
                  <div>
                    <div className="action-label">Generate Token</div>
                    <div className="action-desc">Issue bearer credentials</div>
                  </div>
                </button>

                <button
                  className="action-btn"
                  onClick={() => handleQuickAction('System Diagnostics')}
                >
                  <div className="action-icon">
                    <Cpu size={18} />
                  </div>
                  <div>
                    <div className="action-label">Run Diagnostics</div>
                    <div className="action-desc">Check cluster health</div>
                  </div>
                </button>

                <button
                  className="action-btn"
                  onClick={() => handleQuickAction('Download Security Audit')}
                >
                  <div className="action-icon">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="action-label">Audit Logs</div>
                    <div className="action-desc">Export security CSV</div>
                  </div>
                </button>

                <button
                  className="action-btn"
                  onClick={() => handleQuickAction('Security Firewall Sync')}
                >
                  <div className="action-icon">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div className="action-label">Sync Firewall</div>
                    <div className="action-desc">Update zero-trust rules</div>
                  </div>
                </button>
              </div>
            </section>

            {/* Recent Activity Panel */}
            <section className="glass-card activity-panel">
              <div className="panel-header">
                <h3 className="panel-title">
                  <Activity size={18} className="gradient-text" />
                  <span>Recent Activity Feed</span>
                </h3>
                <span className="panel-badge">Live Real-Time Logs</span>
              </div>

              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon-wrapper act-green">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="activity-details">
                    <div className="activity-title">Portal Authentication Granted</div>
                    <div className="activity-subtitle">
                      Successful login from IP 192.168.1.104 via Web Application
                    </div>
                  </div>
                  <div className="activity-time">2 mins ago</div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon-wrapper act-blue">
                    <Key size={18} />
                  </div>
                  <div className="activity-details">
                    <div className="activity-title">API Key Created</div>
                    <div className="activity-subtitle">
                      Token <code>neoera_prod_v2</code> provisioned for microservices
                    </div>
                  </div>
                  <div className="activity-time">45 mins ago</div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon-wrapper act-purple">
                    <Server size={18} />
                  </div>
                  <div className="activity-details">
                    <div className="activity-title">Cluster Auto-Scaled</div>
                    <div className="activity-subtitle">
                      us-east-1a node capacity increased to meet request volume
                    </div>
                  </div>
                  <div className="activity-time">3 hours ago</div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon-wrapper act-amber">
                    <Lock size={18} />
                  </div>
                  <div className="activity-details">
                    <div className="activity-title">Security Audit Completed</div>
                    <div className="activity-subtitle">
                      0 vulnerabilities found in automated daily scan
                    </div>
                  </div>
                  <div className="activity-time">Yesterday</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
