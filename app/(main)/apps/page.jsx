"use client";

import { useState } from 'react';
import { YouTube, Instagram, Play, Lock } from '../../../components/Icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Apps() {
  const [toastMessage, setToastMessage] = useState('');
  
  const [appsList, setAppsList] = useState([
      { id: 1, name: "YouTube", category: "Entertainment", blocked: false, icon: <YouTube size={24} />, color: '#ef4444' },
      { id: 2, name: "Instagram", category: "Social Media", blocked: true, icon: <Instagram size={24} />, color: '#ec4899' },
      { id: 3, name: "Roblox", category: "Gaming", blocked: false, icon: <Play size={24} />, color: '#3b82f6' },
      { id: 4, name: "TikTok", category: "Entertainment", blocked: true, icon: <Play size={24} />, color: '#10b981' }
  ]);

  const showToast = (message) => {
      setToastMessage(message);
      setTimeout(() => {
          setToastMessage('');
      }, 3000);
  };

  const toggleApp = (id, name) => {
    setAppsList(prev => prev.map(app => app.id === id ? { ...app, blocked: !app.blocked } : app));
    showToast(`${name} status updated`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Application Blocking</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Select which applications to restrict across all mapped devices.</p>
        
        <div className="list-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <AnimatePresence>
            {appsList.map(app => (
                <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} key={app.id} 
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                    
                    {app.blocked && (
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', zIndex: 1, backdropFilter: 'grayscale(50%)' }} />
                    )}

                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', zIndex: 2 }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ color: app.color, background: `${app.color}20`, width: '56px', height: '56px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {app.icon}
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{app.name}</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{app.category}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', zIndex: 2 }}>
                        <span style={{ fontSize: '0.9rem', color: app.blocked ? 'var(--danger)' : 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {app.blocked && <Lock size={14} />}
                            {app.blocked ? 'Access Blocked' : 'Access Allowed'}
                        </span>
                        <label className="toggle-switch" style={{ cursor: 'pointer' }}>
                            <input type="checkbox" checked={app.blocked} onChange={() => toggleApp(app.id, app.name)} />
                            <span className="slider" style={{ background: app.blocked ? 'var(--danger)' : 'rgba(255,255,255,0.1)' }}></span>
                        </label>
                    </div>
                </motion.div>
            ))}
            </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
      {toastMessage && (
        <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            style={{ 
                position: 'fixed', 
                bottom: '24px', 
                right: '24px', 
                background: 'var(--success)', 
                color: 'white', 
                padding: '1rem 2rem', 
                borderRadius: '12px', 
                fontWeight: 600, 
                zIndex: 1000,
                boxShadow: '0 10px 25px rgba(16, 185, 129, 0.4)'
            }}>
            {toastMessage}
        </motion.div>
      )}
      </AnimatePresence>
    </motion.div>
  );
}
