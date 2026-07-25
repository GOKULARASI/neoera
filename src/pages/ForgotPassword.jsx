import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle2, Zap, AlertCircle, RefreshCw, KeyRound } from 'lucide-react';
import '../styles/ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Email address is required');
      return false;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail()) return;

    setIsLoading(true);

    setTimeout(() => {
      // Generate demo OTP reset code
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(`${code.substring(0, 3)}-${code.substring(3)}`);
      setIsLoading(false);
      setIsSent(true);
      startResendTimer();
    }, 1200);
  };

  const startResendTimer = () => {
    setResendCooldown(30);
    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setIsLoading(true);
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(`${code.substring(0, 3)}-${code.substring(3)}`);
      setIsLoading(false);
      startResendTimer();
    }, 800);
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

      {/* Forgot Password Card */}
      <div className="glass-card forgot-card">
        {/* Header */}
        <div className="brand-header">
          <div className="brand-badge">
            <Zap size={14} />
            <span>NEOERA INFOTECH</span>
          </div>
          <h1 className="brand-title gradient-text">Reset Password</h1>
          <p className="brand-subtitle">
            {!isSent
              ? 'Enter your work email to receive a secure recovery code'
              : 'Security verification code dispatched'}
          </p>
        </div>

        {!isSent ? (
          /* Step 1: Enter Email Form */
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="reset-email">
                Work Email Address
              </label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={handleInputChange}
                  placeholder="name@company.com"
                  className={`form-input ${error ? 'input-error' : ''}`}
                  autoComplete="email"
                />
              </div>
              {error && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Generating Code...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Recovery Instructions</span>
                </>
              )}
            </button>

            <Link to="/login" className="back-to-login-btn">
              <ArrowLeft size={16} />
              <span>Back to Login</span>
            </Link>
          </form>
        ) : (
          /* Step 2: Confirmation & Demo OTP View */
          <div className="success-reset-box">
            <div className="success-icon-wrapper">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="success-title">Instructions Sent!</h2>
            <p className="success-description">
              We have dispatched recovery instructions to <strong>{email}</strong>.
              Use the verification code below to authorize your password reset.
            </p>

            <div className="otp-preview-box">
              <div className="otp-preview-title">
                <KeyRound size={12} style={{ display: 'inline', marginRight: '4px' }} />
                Temporary Verification Code
              </div>
              <div className="otp-code">{generatedCode}</div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={handleResend}
              disabled={resendCooldown > 0 || isLoading}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--border-card)',
                boxShadow: 'none'
              }}
            >
              {isLoading ? (
                <div className="spinner"></div>
              ) : (
                <>
                  <RefreshCw size={16} />
                  <span>
                    {resendCooldown > 0
                      ? `Resend Code (${resendCooldown}s)`
                      : 'Resend Recovery Code'}
                  </span>
                </>
              )}
            </button>

            <Link to="/login" className="back-to-login-btn">
              <ArrowLeft size={16} />
              <span>Return to Login Portal</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
