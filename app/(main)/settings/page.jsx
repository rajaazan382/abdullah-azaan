"use client";

import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon } from '../../../components/Icons';
import { useTheme } from '../../../components/ThemeProvider';

export default function Settings() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Settings & Profile</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '2.5rem' }}>Manage your account and app preferences.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <section>
            <h4 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><User size={18} /> Account Details</h4>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Email Address</label>
                    <input type="email" className="form-control" defaultValue="parent@example.com" disabled />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" style={{ color: 'var(--text-muted)' }}>Parent Name</label>
                    <input type="text" className="form-control" defaultValue="Sarah Connor" />
                </div>
                <button className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '0.5rem 1.5rem', marginTop: '0.5rem' }}>Save Changes</button>
            </div>
        </section>

        <section>
            <h4 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><Bell size={18} /> Notification Preferences</h4>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontWeight: 500 }}>Email Alerts</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Receive weekly summary reports by email.</p>
                    </div>
                    <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                    </label>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontWeight: 500 }}>Push Notifications</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Get instant alerts for screen time limits.</p>
                    </div>
                    <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="slider"></span>
                    </label>
                </div>
            </div>
        </section>

        <section>
            <h4 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}><Moon size={18} /> Appearance</h4>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontWeight: 500 }}>Dark Theme</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Use the premium dark aesthetic globally.</p>
                    </div>
                    <label className="toggle-switch">
                        <input type="checkbox" checked={isDarkMode} onChange={toggleTheme} />
                        <span className="slider"></span>
                    </label>
                </div>
            </div>
        </section>

      </div>
    </motion.div>
  );
}
