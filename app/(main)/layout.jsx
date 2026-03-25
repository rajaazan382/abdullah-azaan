"use client";

import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { Lock } from '../../components/Icons';
import { usePathname } from 'next/navigation';

export default function MainLayout({ children }) {
  // Global simulated lock state across child routes
  const [isLocked, setIsLocked] = useState(false);
  const pathname = usePathname();

  const titleMap = {
    '/dashboard': 'Overview',
    '/devices': 'Device Management',
    '/limits': 'Screen Time Limits',
    '/apps': 'App Blocking'
  };

  const simulateLock = () => setIsLocked(true);
  const unlockDevice = () => setIsLocked(false);

  useEffect(() => {
    window.addEventListener('simulateLock', simulateLock);
    return () => {
      window.removeEventListener('simulateLock', simulateLock);
    };
  }, []);
  
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <h2>{titleMap[pathname] || 'Dashboard'}</h2>
        <div className="page active">
           {children}
        </div>
      </main>

      {/* Locked Modal */}
      <div className={`modal-overlay ${isLocked ? 'active' : ''}`} id="lockModal">
        <div className="glass-panel modal-content">
          <div className="modal-icon"><Lock /></div>
          <h3>Device Locked</h3>
          <p style={{ margin: '1rem 0' }}>Screen time limit exceeded. Contact your parents for an OTP to access the device.</p>
          <div className="form-group">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Enter OTP" 
              style={{ textAlign: 'center', letterSpacing: '0.5rem', fontSize: '1.2rem'}} 
            />
          </div>
          <button className="btn btn-primary" onClick={unlockDevice}>Verify OTP</button>
        </div>
      </div>
    </div>
  );
}
