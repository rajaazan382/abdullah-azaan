"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';
import {
  Shield,
  LayoutDashboard,
  Smartphone,
  Clock,
  Sun,
  Moon,
  LogOut,
  BarChart3,
  Bell,
  Settings
} from './Icons';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isDarkMode, toggleTheme } = useTheme();

  const handleLogout = (e) => {
    e.preventDefault();
    router.push('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Activity Reports', path: '/reports', icon: <BarChart3 size={20} /> },
    { name: 'Devices', path: '/devices', icon: <Smartphone size={20} /> },
    { name: 'Time Limits', path: '/limits', icon: <Clock size={20} /> },
    { name: 'App Blocking', path: '/apps', icon: <Shield size={20} /> },
    { name: 'Alerts', path: '/notifications', icon: <Bell size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar glass-panel" style={{ padding: '2rem 1.5rem', zIndex: 10, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="logo" style={{ paddingLeft: '0.5rem', marginBottom: '2.5rem' }}>
        <Shield /> ParentShield
      </div>
      <nav className="nav-links" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link
              key={link.path}
              href={link.path}
              className="nav-item"
              style={{ 
                position: 'relative', 
                background: 'transparent', 
                border: 'none',
                padding: '0.875rem 1rem',
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: isActive ? 'var(--text-main)' : 'var(--text-muted)'
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-sidebar-tab"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(236, 72, 153, 0.15))',
                    borderLeft: '3px solid var(--primary)',
                    zIndex: -1
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span style={{ marginRight: '0.75rem', display: 'flex', color: isActive ? 'var(--primary)' : 'inherit' }}>
                {link.icon}
              </span>
              <span style={{ fontWeight: isActive ? 600 : 500 }}>
                {link.name}
              </span>
            </Link>
          );
        })}
      </nav>
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button className="nav-item" onClick={toggleTheme} style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit', fontSize: 'inherit', display: 'flex', alignItems: 'center', padding: '0.875rem 1rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <span style={{ marginRight: '0.75rem', display: 'flex' }}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </span>
          <span style={{ fontWeight: 500 }}>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button className="nav-item" onClick={handleLogout} style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit', fontSize: 'inherit', color: 'var(--danger)', display: 'flex', alignItems: 'center', padding: '0.875rem 1rem', cursor: 'pointer' }}>
          <span style={{ marginRight: '0.75rem', display: 'flex' }}><LogOut size={20} /></span> 
          <span style={{ fontWeight: 500 }}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
