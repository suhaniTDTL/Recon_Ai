import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, ShieldCheck, Lock, User, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { authService } from '../services/authService';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await login(username, password);
      
      const userRole = data.role;
      if (!userRole) {
        throw new Error('Unauthorized: No role assigned.');
      }
      
      setTimeout(() => {
        setLoading(false);
        navigate('/app/dashboard');
      }, 1500);
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || err.response?.data?.detail || err.message || 'Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-card">
          <div className="login-header">
            <div className="logo" style={{ marginBottom: '20px' }}>
              <Landmark size={28} color="white" />
            </div>
            <h1>Welcome back</h1>
            <p className="card-subtitle">Please enter your details to sign in.</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            {error && (
              <div style={{ padding: '12px', background: '#fee2e2', color: '#ef4444', borderRadius: '10px', fontSize: '13px', fontWeight: 600 }}>
                {error}
              </div>
            )}
            
            <div className="form-group">
              <label>Username</label>
              <div className="input-with-icon" style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input 
                  type="text" 
                  placeholder="johndo" 
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  style={{ paddingLeft: '40px', width: '100%' }}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-with-icon" style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingLeft: '40px', width: '100%' }}
                  required 
                />
              </div>
              <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>Hint: Use johndo / SecurePassword123</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 600 }}>Forgot password?</a>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', marginTop: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                  Authenticating...
                </>
              ) : 'Sign in to Platform'}
            </button>
          </form>

          <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>

          <div className="login-footer">
            <p>Secure Banking Access | ReconAI 2026</p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="login-visual"
          style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}
        >
          <div style={{ 
            width: '120px', height: '120px', borderRadius: '30px', 
            background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 40px', border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <ShieldCheck size={60} color="white" />
          </div>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>ReconAI Intelligence</h2>
          <p style={{ color: '#aebddd', fontSize: '18px', maxWidth: '400px', lineHeight: '1.6' }}>
            Enterprise-grade RBAC architecture ensuring secure financial data reconciliation.
          </p>
        </motion.div>
        
        <div style={{ 
          position: 'absolute', top: '-10%', right: '-10%', width: '400px', height: '400px', 
          background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)', borderRadius: '50%' 
        }}></div>
      </div>
    </div>
  );
}

