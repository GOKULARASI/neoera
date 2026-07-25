import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, Zap, AlertCircle, CheckCircle2, Shield } from 'lucide-react';
import '../styles/Register.css';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToastNotification = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const getPasswordStrength = (pass) => {
    if (!pass) return { text: '', class: '' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 2) return { text: 'Weak', class: 'weak' };
    if (score <= 4) return { text: 'Medium', class: 'medium' };
    return { text: 'Strong Security', class: 'strong' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    } else if (!/(?=.*[a-zA-Z])(?=.*[0-9])/.test(formData.password)) {
      newErrors.password = 'Password must contain both letters and numbers';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must accept the Terms of Service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      const usersStr = localStorage.getItem('neoera_users');
      const users = usersStr ? JSON.parse(usersStr) : [];

      // Check if email already exists
      const existingUser = users.find(
        (u) => u.email.toLowerCase() === formData.email.trim().toLowerCase()
      );

      if (existingUser) {
        setIsLoading(false);
        setErrors({ email: 'An account with this email already exists' });
        showToastNotification('Email already registered. Try logging in.', 'error');
        return;
      }

      // Create new user
      const newUser = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: 'Enterprise Member',
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('neoera_users', JSON.stringify(users));

      // Auto login session
      const session = {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        token: `neoera_jwt_${Math.random().toString(36).substring(2)}_${Date.now()}`,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem('neoera_session', JSON.stringify(session));

      setIsLoading(false);
      showToastNotification('Account created successfully! Launching Portal...', 'success');

      setTimeout(() => {
        navigate('/dashboard');
      }, 700);
    }, 1000);
  };

  return (
    <div className="page-wrapper">
      {/* Background Animated Glows */}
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

      {/* Register Glass Card */}
      <div className="glass-card register-card">
        {/* Header */}
        <div className="brand-header">
          <div className="brand-badge">
            <Zap size={14} />
            <span>NEOERA INFOTECH</span>
          </div>
          <h1 className="brand-title gradient-text">Create Account</h1>
          <p className="brand-subtitle">Join the enterprise cloud intelligence platform</p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="register-name">
              Full Name
            </label>
            <div className="input-wrapper">
              <User className="input-icon" size={18} />
              <input
                id="register-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Alex Rivera"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                autoComplete="name"
              />
            </div>
            {errors.name && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.name}</span>
              </div>
            )}
          </div>

          {/* Email Address */}
          <div className="form-group">
            <label className="form-label" htmlFor="register-email">
              Work Email Address
            </label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                id="register-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="alex@company.com"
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

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="register-password">
              Password
            </label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••••••"
                className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
                autoComplete="new-password"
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

            {/* Strength meter bar */}
            {formData.password && (
              <div className="password-strength-container">
                <div className="strength-meter-bar">
                  <div className={`strength-meter-fill ${passwordStrength.class}`}></div>
                </div>
                <span className="strength-text">
                  Strength: <strong>{passwordStrength.text}</strong>
                </span>
              </div>
            )}

            {errors.password && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.password}</span>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="register-confirm">
              Confirm Password
            </label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                id="register-confirm"
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="••••••••••••"
                className={`form-input has-toggle ${errors.confirmPassword ? 'input-error' : ''}`}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.confirmPassword}</span>
              </div>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="terms-checkbox-group">
            <label className="terms-label">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleInputChange}
                className="custom-checkbox"
              />
              <span>
                I agree to NeoEra's <a href="#terms" className="auth-link">Terms of Service</a> and <a href="#privacy" className="auth-link">Privacy Policy</a>
              </span>
            </label>
            {errors.agreeTerms && (
              <div className="error-message">
                <AlertCircle size={14} />
                <span>{errors.agreeTerms}</span>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner"></div>
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Register Workspace</span>
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="register-footer">
          Already registered?{' '}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
