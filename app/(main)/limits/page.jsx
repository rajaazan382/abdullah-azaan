"use client";

import { motion } from 'framer-motion';

export default function Limits() {
  const simulateLock = () => {
    window.dispatchEvent(new Event('simulateLock'));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel">
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem', fontWeight: 600 }}>Daily Usage Limits</h3>
        <p style={{ marginBottom: '2.5rem', color: 'var(--text-muted)' }}>Set start and end times to restrict access. Out of bounds usage will lock the device automatically.</p>
        
        <div className="limits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <label className="form-label" style={{ display: 'block', fontSize: '1rem', fontWeight: 500, marginBottom: '1rem' }}>Active Window Start</label>
                <div className="time-selector">
                    <input type="time" className="time-input" defaultValue="08:00" style={{ width: '100%', padding: '0.875rem', fontSize: '1.25rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', color: 'var(--primary)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer' }} />
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>Devices will unlock at this time.</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <label className="form-label" style={{ display: 'block', fontSize: '1rem', fontWeight: 500, marginBottom: '1rem' }}>Active Window End</label>
                <div className="time-selector">
                    <input type="time" className="time-input" defaultValue="20:00" style={{ width: '100%', padding: '0.875rem', fontSize: '1.25rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', color: 'var(--danger)', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer' }} />
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>Devices will lock down at this time.</p>
            </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '3rem 0' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(239, 68, 68, 0.05)', padding: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: 'var(--radius-md)', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
                <h4 style={{ color: 'var(--danger)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Preview Locked State</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Simulate how the device looks when screen time is exceeded.</p>
            </div>
            <button className="btn" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', padding: '0.75rem 1.5rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }} onClick={simulateLock}>Lock Device</button>
        </div>
    </motion.div>
  );
}
