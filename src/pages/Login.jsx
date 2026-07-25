import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Zap, AlertCircle, CheckCircle2, Shield } from 'lucide-react';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Initialize demo user if no users exist in localStorage
  useEffect(() => {
    const existingUsers = localStorage.getItem('neoera_users');
    if (!existingUsers) {
      const defaultUser = [
        {
          name: 'Alex Rivera',
          email: 'admin@neoera.com',
          password: 'Password123!',
          role: 'Senior Enterprise Lead',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('neoera_users', JSON.stringify(defaultUser));
    }
  }, []);

  const showToastNotification = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error for field being edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API network request delay
    setTimeout(() => {
      const usersStr = localStorage.getItem('neoera_users');
      const users = usersStr ? JSON.parse(usersStr) : [];
      
      const foundUser = users.find(
        (u) => u.email.toLowerCase() === formData.email.trim().toLowerCase()
      );

      if (!foundUser) {
        setIsLoading(false);
        setErrors({ email: 'No account found with this email address' });
        showToastNotification('Account does not exist. Please register first.', 'error');
        return;
      }

      if (foundUser.password !== formData.password) {
        setIsLoading(false);
        setErrors({ password: 'Invalid password credentials' });
        showToastNotification('Authentication failed. Check your password.', 'error');
        return;
      }

      // Successful authentication
      const session = {
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role || 'Enterprise User',
        token: `neoera_jwt_${Math.random().toString(36).substring(2)}_${Date.now()}`,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem('neoera_session', JSON.stringify(session));
      setIsLoading(false);
      showToastNotification('Welcome back! Redirecting to Dashboard...', 'success');

      setTimeout(() => {
        navigate('/dashboard');
      }, 600);
    }, 1000);
  };

  const handleDemoFill = () => {
    setFormData({
      email: 'admin@neoera.com',
      password: 'Password123!',
      rememberMe: true
    });
    setErrors({});
  };

  return (
    <div className="page-wrapper">
      {/* Background Animated Glow Effects */}
      <div className="ambient-background">
        <div className="glow-circle glow-circle-1"></div>
        <div className="glow-circle glow-circle-2"></div>
        <div className="glow-circle glow-circle-3"></div>
      </div>
      <div className="grid-overlay"></div>

      {/* Toast Notification Container */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            {toast.type === 'error' && <AlertCircle size={18} />}
            {toast.type === 'success' && <CheckCircle2 size={18} />}
            {toast.type === 'info' && <Shield size={18} />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Glass Card Container */}
      <div className="glass-card login-card">
        {/* Brand Header */}
        <div className="brand-header">
          <div className="brand-badge">
            <Zap size={14} />
            <span>NEOERA INFOTECH</span>
          </div>
          <h1 className="brand-title gradient-text">Enterprise Portal</h1>
          <p className="brand-subtitle">Sign in to access your high-performance workspace</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              Email Address
            </label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                id="login-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@company.com"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                autoComplete="email"
              />
            </div>
            {errors.email && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.email}</span>
              </div>
            )}
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Password
            </label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••••••"
                className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.password}</span>
              </div>
            )}
          </div>

          {/* Options Row */}
          <div className="login-form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                className="custom-checkbox"
              />
              <span>Remember this device</span>
            </label>
            <Link to="/forgot-password" className="forgot-link">
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner"></div>
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <LogIn size={18} />
                <span>Sign In to Portal</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Credentials Helper Box */}
        <div className="demo-credentials-box">
          <div className="demo-title">
            <Shield size={14} />
            <span>Demo Test Credentials</span>
          </div>
          <p style={{ margin: '0.2rem 0' }}>
            Email: <code>admin@neoera.com</code>
          </p>
          <p style={{ margin: '0.2rem 0' }}>
            Password: <code>Password123!</code>
          </p>
          <button
            type="button"
            onClick={handleDemoFill}
            style={{
              marginTop: '0.5rem',
              background: 'none',
              border: 'none',
              color: 'var(--primary)',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: '600',
              textDecoration: 'underline'
            }}
          >
            Auto-fill Demo Credentials
          </button>
        </div>

        {/* Footer Link */}
        <div className="login-footer">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
