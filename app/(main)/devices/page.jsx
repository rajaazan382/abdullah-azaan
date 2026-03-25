"use client";

import { useState } from 'react';
import { Smartphone, Monitor, Plus, Trash2, Laptop } from '../../../components/Icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Devices() {
  const [devices, setDevices] = useState([
      { id: 1, name: "Timmy's iPhone 13", type: "Mobile", status: "Active", time: "3h 10m", lastSync: "Just now" },
      { id: 2, name: "Family iPad", type: "Tablet", status: "Non-Active", time: "1h 05m", lastSync: "2 hours ago" },
      { id: 3, name: "Timmy's Macbook", type: "Laptop", status: "Active", time: "0h 05m", lastSync: "10 mins ago" }
  ]);

  const removeDevice = (id) => {
    setDevices(devices.filter(d => d.id !== id));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'Mobile': return <Smartphone size={20} />;
      case 'Laptop': return <Laptop size={20} />;
      default: return <Monitor size={20} />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Managed Devices</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Monitor and restrict devices remotely.</p>
            </div>
            <button className="btn btn-primary" style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem', borderRadius: 'var(--radius-md)' }}>
                <Plus size={18} /> Add Device
            </button>
        </div>

        <div className="list-container">
            <AnimatePresence>
            {devices.map((d) => (
                <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="list-item" 
                    key={d.id}
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
                >
                    <div className="item-info">
                        <div className="item-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', width: '48px', height: '48px', borderRadius: '12px' }}>
                            {getIcon(d.type)}
                        </div>
                        <div className="item-details">
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                              {d.name}
                              <span className={`badge ${d.status === 'Active' ? 'badge-active' : 'badge-inactive'}`} style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>{d.status}</span>
                            </h4>
                            <p style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                              <span>Today: <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>{d.time}</strong></span>
                              <span style={{ opacity: 0.5 }}>•</span>
                              <span>Sync: {d.lastSync}</span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <button 
                            onClick={() => removeDevice(d.id)} 
                            style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', color: 'var(--danger)', cursor: 'pointer', padding: '0.6rem', borderRadius: '8px', transition: 'var(--transition)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} 
                            onMouseOver={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'} 
                            onMouseOut={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.05)'}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                </motion.div>
            ))}
            </AnimatePresence>
            {devices.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
                    <Monitor size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                    <p style={{ fontSize: '1.1rem' }}>No devices managed yet.</p>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Click "Add Device" to get started.</p>
                </motion.div>
            )}
        </div>
    </motion.div>
  );
}
