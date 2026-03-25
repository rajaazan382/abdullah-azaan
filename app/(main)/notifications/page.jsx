"use client";

import { motion } from 'framer-motion';
import { Bell, AlertTriangle, Shield, Clock } from '../../../components/Icons';

export default function Notifications() {
  const alerts = [
    { id: 1, type: 'warning', title: 'Daily Limit Reached', message: "Timmy's iPhone 13 reached its daily screen time limit.", time: '10 mins ago', icon: <Clock size={20} /> },
    { id: 2, type: 'danger', title: 'Suspicious Activity', message: "Attempt to access blocked app 'Instagram'.", time: '1 hour ago', icon: <Shield size={20} /> },
    { id: 3, type: 'info', title: 'Device Synced', message: "Family iPad synced settings successfully.", time: '2 hours ago', icon: <Bell size={20} /> },
    { id: 4, type: 'warning', title: 'Approaching Limit', message: "Timmy's Macbook has 15 mins remaining.", time: 'Yesterday', icon: <AlertTriangle size={20} /> },
  ];

  const getAlertStyle = (type) => {
    switch(type) {
      case 'danger': return { bg: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: 'rgba(239, 68, 68, 0.2)' };
      case 'warning': return { bg: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', border: 'rgba(245, 158, 11, 0.2)' };
      default: return { bg: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', border: 'rgba(99, 102, 241, 0.2)' };
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Notifications & Alerts</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Stay updated on device activity.</p>
        </div>
        <button className="btn" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Mark all as read</button>
      </div>

      <div className="list-container">
        {alerts.map((alert, index) => {
          const style = getAlertStyle(alert.type);
          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="list-item" 
              key={alert.id}
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: '12px' }}
            >
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', width: '100%' }}>
                <div style={{ background: style.bg, color: style.color, minWidth: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${style.border}` }}>
                  {alert.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{alert.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{alert.message}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
