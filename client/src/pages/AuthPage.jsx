import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Landmark, ArrowRight, ShieldCheck, CheckCircle,
  Database, Lock, FileText, Check, Cpu, Eye, EyeOff
} from 'lucide-react';
import { Select } from 'antd';
import './AuthPage.css';
import { useAuth } from '../hooks/useAuth';
import { registerUser } from '../api/authApi';
import Swal from 'sweetalert2';

export default function AuthPage({ initialView = 'login' }) {
  const [isFlipped, setIsFlipped] = useState(initialView === 'register');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  // Register State
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regEmployeeId, setRegEmployeeId] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState(2); // default Finance=2
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading and Error States
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [loadingRegister, setLoadingRegister] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const roles = [
    { label: "Admin", value: 1 },
    { label: "Finance", value: 2 },
    { label: "Operations", value: 3 },
    { label: "Audit", value: 4 },
    { label: "CXO", value: 5 }
  ];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    setFormErrors({});
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoadingLogin(true);
    try {
      const response = await login(username, password);
      Swal.fire({
        title: 'Access Granted',
        text: `Welcome back, ${response.role}`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        background: '#111827',
        color: '#fff'
      });
      navigate('/app/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      const errMsg = error.response?.data?.message || error.response?.data?.detail || error.message || 'Invalid credentials. Please try again.';
      Swal.fire({
        title: 'Access Denied',
        text: errMsg,
        icon: 'error',
        background: '#111827',
        color: '#fff'
      });
    } finally {
      setLoadingLogin(false);
    }
  };

  const validateForm = () => {
    const errors = {};

    // Required fields check
    if (!regUsername.trim()) errors.username = 'Username is required';
    if (!regEmail.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(regEmail)) {
      errors.email = 'Invalid email format';
    }

    if (!regEmployeeId.trim()) errors.employee_id = 'Employee ID is required';

    if (!regPhone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(regPhone)) {
      errors.phone = 'Phone must be exactly 10 digits';
    }

    // Password rules check: >=8 characters, at least one uppercase, lowercase, special char
    if (!regPassword) {
      errors.password = 'Password is required';
    } else {
      if (regPassword.length < 8) {
        errors.password = 'Password must be at least 8 characters';
      } else if (!/[A-Z]/.test(regPassword)) {
        errors.password = 'Password must contain at least one uppercase letter';
      } else if (!/[a-z]/.test(regPassword)) {
        errors.password = 'Password must contain at least one lowercase letter';
      } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(regPassword)) {
        errors.password = 'Password must contain at least one special character';
      }
    }

    if (regPassword !== regConfirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoadingRegister(true);
    try {
      const payload = {
        username: regUsername,
        email: regEmail,
        password: regPassword,
        employee_id: regEmployeeId,
        phone: regPhone,
        role: regRole
      };

      await registerUser(payload);

      Swal.fire({
        title: 'Success!',
        text: 'User registered successfully',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        background: '#111827',
        color: '#fff'
      });

      setTimeout(() => {
        // Reset fields
        setRegUsername('');
        setRegEmail('');
        setRegEmployeeId('');
        setRegPhone('');
        setRegRole(2);
        setRegPassword('');
        setRegConfirmPassword('');
        setFormErrors({});

        // Flip back to login and redirect
        setIsFlipped(false);
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error('Registration failed:', error);
      let errMsg = 'An error occurred during registration. Please try again.';

      if (error.response?.data) {
        const data = error.response.data;
        const serverErrors = {};

        if (typeof data === 'object') {
          Object.keys(data).forEach(key => {
            if (Array.isArray(data[key])) {
              serverErrors[key] = data[key][0];
            } else {
              serverErrors[key] = data[key];
            }
          });
          setFormErrors(serverErrors);

          // Construct message based on backend duplicate response
          if (data.username) {
            errMsg = `Username error: ${serverErrors.username}`;
          } else if (data.email) {
            errMsg = `Email error: ${serverErrors.email}`;
          } else if (data.message || data.detail) {
            errMsg = data.message || data.detail;
          }
        }
      } else if (error.message) {
        errMsg = error.message;
      }

      Swal.fire({
        title: 'Registration Failed',
        text: errMsg,
        icon: 'error',
        background: '#111827',
        color: '#fff',
        confirmButtonColor: '#6366F1'
      });
    } finally {
      setLoadingRegister(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Background Elements */}
      <div className="auth-bg-grid"></div>
      <div className="auth-glow-orb auth-orb-1"></div>
      <div className="auth-glow-orb auth-orb-2"></div>
      <div className="auth-glow-orb auth-orb-3"></div>

      {/* LEFT SIDE: Branding & Visuals */}
      <div className="auth-left">
        <div className="auth-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <Landmark size={40} className="auth-brand-icon" />
          <span>ReconAI</span>
        </div>

        <motion.h1
          className="auth-headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          AI-Powered <br /> Reconciliation Intelligence
        </motion.h1>

        <motion.p
          className="auth-subhead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Automate bank reconciliation, exception management, AI matching, and audit workflows from one enterprise platform.
        </motion.p>

        <motion.div
          className="auth-visuals"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {/* Animated Workflow */}
          {/* <div className="auth-workflow">
            <div className="workflow-step">
              <div className="workflow-step-icon"><FileText size={20} /></div>
              <span>Upload Statement</span>
            </div>
            <ArrowRight size={16} className="workflow-arrow" />
            <div className="workflow-step">
              <div className="workflow-step-icon"><Cpu size={20} /></div>
              <span>AI Parsing</span>
            </div>
            <ArrowRight size={16} className="workflow-arrow" />
            <div className="workflow-step">
              <div className="workflow-step-icon"><CheckCircle size={20} /></div>
              <span>Transaction Matching</span>
            </div>
            <ArrowRight size={16} className="workflow-arrow" />
            <div className="workflow-step">
              <div className="workflow-step-icon"><Database size={20} /></div>
              <span>Audit Logging</span>
            </div>
          </div> */}

          {/* KPI Cards */}
          <div className="auth-kpis">
            {/* <div className="kpi-card">
              <div className="kpi-icon-wrapper"><CheckCircle size={24} /></div>
              <div className="kpi-info">
                <h4>98.7%</h4>
                <p>Reconciliation Accuracy</p>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon-wrapper"><Database size={24} /></div>
              <div className="kpi-info">
                <h4>1.2M+</h4>
                <p>Transactions Processed</p>
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE: Auth Card */}
      <div className="auth-right">
        <div className="auth-flip-container">
          <div className={`auth-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>

            {/* Front: Login Form */}
            <div className="auth-card-front">
              <h2>Welcome Back</h2>
              <p>Sign in to your enterprise control center.</p>

              <form onSubmit={handleLogin}>
                <div className="auth-form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username (e.g. admin)"
                    required
                  />
                </div>
                <div className="auth-form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="auth-options">
                  <label className="auth-checkbox">
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#" className="forgot-link">Forgot password?</a>
                </div>

                 <button type="submit" className="auth-submit-btn" disabled={loadingLogin}>
                  {loadingLogin ? 'Accessing Platform...' : 'Access Platform'}
                </button>
              </form>

              <div className="auth-switch">
                Don't have an account?
                <button onClick={handleFlip}>Create Enterprise Account</button>
              </div>

              {/* <div className="auth-security-badges">
                <div className="security-badge"><ShieldCheck size={14} /> RBI Ready</div>
                <div className="security-badge"><Lock size={14} /> DPDP Compliant</div>
                <div className="security-badge"><Check size={14} /> Encrypted</div>
              </div> */}
            </div>

            {/* Back: Register Form */}
            <div className="auth-card-back" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2>Create Account</h2>
              <p style={{ marginBottom: '20px' }}>Request access to the ReconAI platform.</p>

              <form onSubmit={handleRegister}>
                <div className="auth-grid-2col">
                  <div className="auth-form-group">
                    <label>Username</label>
                    <input
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="finance_user2"
                      required
                    />
                    {formErrors.username && <span className="error-text">{formErrors.username}</span>}
                  </div>

                  <div className="auth-form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="finance2@test.com"
                      required
                    />
                    {formErrors.email && <span className="error-text">{formErrors.email}</span>}
                  </div>

                  <div className="auth-form-group">
                    <label>Employee ID</label>
                    <input
                      type="text"
                      value={regEmployeeId}
                      onChange={(e) => setRegEmployeeId(e.target.value)}
                      placeholder="EMP002"
                      required
                    />
                    {formErrors.employee_id && <span className="error-text">{formErrors.employee_id}</span>}
                  </div>

                  <div className="auth-form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="9876543211"
                      required
                    />
                    {formErrors.phone && <span className="error-text">{formErrors.phone}</span>}
                  </div>

                  <div className="auth-form-group">
                    <label>Password</label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        style={{ paddingRight: '40px' }}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#cbd5e1',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          outline: 'none'
                        }}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {formErrors.password && <span className="error-text">{formErrors.password}</span>}
                  </div>

                  <div className="auth-form-group">
                    <label>Confirm Password</label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        style={{ paddingRight: '40px' }}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#cbd5e1',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          outline: 'none'
                        }}
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {formErrors.confirmPassword && <span className="error-text">{formErrors.confirmPassword}</span>}
                  </div>

                  <div className="auth-form-group auth-grid-full">
                    <label style={{ display: 'block', marginBottom: '8px' }}>Role</label>
                    <Select
                      value={regRole}
                      onChange={(value) => setRegRole(value)}
                      options={roles}
                      className="auth-select-custom"
                      dropdownClassName="auth-select-dropdown"
                    />
                    {formErrors.role && <span className="error-text">{formErrors.role}</span>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loadingRegister}
                  style={{ opacity: loadingRegister ? 0.7 : 1, cursor: loadingRegister ? 'not-allowed' : 'pointer' }}
                >
                  {loadingRegister ? 'Registering...' : 'Create Enterprise Account'}
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?
                <button onClick={handleFlip}>Back to Login</button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      {/* <div className="auth-status-bar">
        <div className="status-item">
          <div className="status-dot"></div>
          System Status: Operational
        </div>
        <div className="status-item">
          <Cpu size={14} color="#8B5CF6" />
          AI Engine: Active
        </div>
        <div className="status-item">
          <Lock size={14} color="#6366F1" />
          Audit Logging: Enabled
        </div>
      </div> */}

    </div>
  );
}
