import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Landmark, ArrowRight, ShieldCheck, Zap, Bot, BarChart3,
  Layers, Lock, Database, Search, Users, Shield, Cpu, RefreshCw
} from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Admin');
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'features', 'security', 'contact'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 150) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fade-in animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="landing-page">
      {/* Background Elements */}
      <div className="animated-grid"></div>
      <div className="horizon-glow"></div>

      {/* Solid Floating Spheres */}
      <motion.div
        className="solid-sphere sphere-1"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="solid-sphere sphere-2"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* 1. NAVBAR */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-logo">
            <Landmark size={28} className="logo-icon" />
            <span>ReconAI</span>
          </div>
          <div className="nav-links">
            <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
            <a href="#features" className={activeSection === 'features' ? 'active' : ''}>Features</a>
            <a href="#security" className={activeSection === 'security' ? 'active' : ''}>Security</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </div>
          <div className="nav-actions">
            <button className="nav-register-btn" onClick={() => navigate('/register')}>
              Register
            </button>
            <button className="nav-login-btn-highlight" onClick={() => navigate('/login')}>
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="about" className="hero-section">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 variants={fadeIn} className="hero-title">
            AI-Powered <br />
            <span className="gradient-text">Reconciliation Intelligence</span>
          </motion.h1>
          <motion.p variants={fadeIn} className="hero-subtitle">
            Automate collection-to-bank reconciliation, exception handling, AI matching, and audit compliance from one enterprise platform.
          </motion.p>
          <motion.div variants={fadeIn} className="hero-actions">
            <button className="btn-primary-glow" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="btn-secondary-glow" onClick={() => navigate('/signup')}>
              Register <ArrowRight size={18} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. HERO VISUAL */}
      <section className="hero-visual-section">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-dashboard-preview"
        >
          <div className="dashboard-mock">
            <div className="mock-header">
              <div className="mock-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="mock-search"></div>
            </div>
            <div className="mock-body">
              <div className="mock-sidebar">
                <div className="mock-item active"></div>
                <div className="mock-item"></div>
                <div className="mock-item"></div>
                <div className="mock-item"></div>
              </div>
              <div className="mock-content">
                <div className="mock-kpis">
                  <div className="mock-kpi-card">
                    <div className="kpi-val">98.7%</div>
                    <div className="kpi-label">Recon Accuracy</div>
                  </div>
                  <div className="mock-kpi-card">
                    <div className="kpi-val">1.2M</div>
                    <div className="kpi-label">Txn Processed</div>
                  </div>
                  <div className="mock-kpi-card">
                    <div className="kpi-val">12</div>
                    <div className="kpi-label">Fraud Alerts</div>
                  </div>
                </div>
                <div className="mock-chart">
                  <div className="chart-bar h-1"></div>
                  <div className="chart-bar h-2"></div>
                  <div className="chart-bar h-3"></div>
                  <div className="chart-bar h-4"></div>
                  <div className="chart-bar h-5"></div>
                </div>
                <div className="mock-table">
                  <div className="mock-table-row header"></div>
                  <div className="mock-table-row"></div>
                  <div className="mock-table-row"></div>
                  <div className="mock-table-row"></div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              className="float-panel float-1"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <Bot size={20} color="#10b981" />
              <span>AI Match Confidence: 99%</span>
            </motion.div>
            <motion.div
              className="float-panel float-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
            >
              <ShieldCheck size={20} color="#6366f1" />
              <span>Audit Log Recorded</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 4. BUSINESS FLOW SECTION */}
      <section className="workflow-section">
        <h2 className="section-title">Automated Enterprise Pipeline</h2>
        <div className="workflow-container">
          {[
            { icon: Users, label: "Customer Payment" },
            { icon: Database, label: "LMS Transaction" },
            { icon: Search, label: "Statement Upload" },
            { icon: Bot, label: "AI Matching" },
            { icon: RefreshCw, label: "Reconciliation" },
            { icon: Zap, label: "Exception Queue" },
            { icon: Shield, label: "Audit Logging" },
          ].map((step, idx) => (
            <React.Fragment key={idx}>
              <motion.div
                className="workflow-node"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="node-icon"><step.icon size={24} /></div>
                <p>{step.label}</p>
              </motion.div>
              {idx < 6 && (
                <div className="workflow-arrow">
                  <ArrowRight size={20} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 5. KPI SECTION */}
      <section className="kpi-section">
        <div className="kpi-grid">
          <div className="kpi-box">
            <h3 className="gradient-text">98.7%</h3>
            <p>Reconciliation Accuracy</p>
          </div>
          <div className="kpi-box">
            <h3 className="gradient-text">1.2M+</h3>
            <p>Transactions Processed</p>
          </div>
          <div className="kpi-box">
            <h3 className="gradient-text">99.9%</h3>
            <p>Audit Traceability</p>
          </div>
          <div className="kpi-box">
            <h3 className="gradient-text">87%</h3>
            <p>Auto Resolution</p>
          </div>
        </div>
      </section>



      {/* 7. CORE MODULES SECTION */}
      <section id="features" className="modules-section">
        <h2 className="section-title">Core Operations Modules</h2>
        <div className="modules-grid">
          {[
            { title: 'Upload Center', icon: Database, desc: 'Securely ingest PDF, CSV, and MT940 statements.' },
            { title: 'Reconciliation Engine', icon: RefreshCw, desc: 'High-volume matching with deterministic and AI rules.' },
            { title: 'Exception Queue', icon: Zap, desc: 'Manage unresolved cases and amount mismatches.' },
            { title: 'Audit Intelligence', icon: ShieldCheck, desc: 'Complete traceability of every user and AI action.' },
            { title: 'AI Matching', icon: Bot, desc: 'Fuzzy logic and NLP narration parsing for edge cases.' },
            { title: 'Reports & Analytics', icon: BarChart3, desc: 'Exportable compliance and performance reporting.' }
          ].map((mod, idx) => (
            <motion.div
              key={idx}
              className="module-card glass-panel"
              whileHover={{ y: -5 }}
            >
              <div className="module-icon"><mod.icon size={28} /></div>
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. SECURITY & COMPLIANCE */}
      <section id="security" className="security-section">
        <h2 className="section-title">Enterprise Security & Compliance</h2>
        <div className="security-badges">
          {[
            'RBI Ready', 'DPDP Compliant', 'Role-Based Access',
            'Immutable Audit Logs', 'AI Explainability', 'Encrypted Infrastructure'
          ].map((badge, idx) => (
            <div key={idx} className="security-badge-item">
              <Lock size={20} color="#10b981" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section id="contact" className="cta-section">
        <div className="cta-card glass-panel">
          <h2>Transform Financial Operations with AI</h2>
          <p>Join the next generation of intelligent enterprise banking operations.</p>
          <div className="cta-actions">
            <button className="btn-primary-glow">Schedule Demo</button>
            <button className="btn-secondary-glow">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="nav-logo">
              <Landmark size={24} />
              <span>ReconAI</span>
            </div>
            <p>Enterprise AI Reconciliation</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Modules</a>
              <a href="#">Integrations</a>
            </div>
            <div>
              <h4>Security</h4>
              <a href="#">Compliance</a>
              <a href="#">Audit Logs</a>
              <a href="#">Data Protection</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 ReconAI Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
