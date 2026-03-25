"use client";

import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { Smartphone, Clock, Shield } from '../../../components/Icons';
import { useTheme } from '../../../components/ThemeProvider';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    
    Chart.defaults.color = isDarkMode ? '#94a3b8' : '#64748b';
    Chart.defaults.font.family = "'Inter', sans-serif";

    chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['YouTube', 'Instagram', 'Roblox', 'TikTok', 'Browser'],
            datasets: [{
                label: 'Hours Spent',
                data: [1.5, 2.2, 0.8, 1.1, 0.5],
                backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.8)' : 'rgba(99, 102, 241, 0.6)',
                borderRadius: 8,
                borderSkipped: false,
                borderWidth: 0,
                barThickness: 32,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                    titleColor: isDarkMode ? '#f8fafc' : '#0f172a',
                    bodyColor: isDarkMode ? '#cbd5e1' : '#475569',
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: false,
                    borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)', drawBorder: false },
                    border: { display: false }
                },
                x: {
                    grid: { display: false },
                    border: { display: false }
                }
            }
        }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [isDarkMode]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <div className="dashboard-grid">
          <motion.div variants={item} className="glass-panel stat-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="stat-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={24} /></div>
              <div className="stat-details">
                  <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.25rem' }}>Total Screen Time Today</h3>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>4h 20m</p>
              </div>
          </motion.div>
          <motion.div variants={item} className="stat-card glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--warning)' }}>
              <div className="stat-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', color: 'var(--warning)', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Clock size={24} /></div>
              <div className="stat-details">
                  <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.25rem' }}>Remaining Daily Limit</h3>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>1h 40m</p>
              </div>
          </motion.div>
          <motion.div variants={item} className="stat-card glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="stat-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', color: 'var(--secondary)', background: 'rgba(236, 72, 153, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Shield size={24} /></div>
              <div className="stat-details">
                  <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.25rem' }}>Blocked Attempts</h3>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>12</p>
              </div>
          </motion.div>
      </div>
      <motion.div variants={item} className="glass-panel" style={{ marginTop: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>App Usage Breakdown</h3>
          <div className="chart-container" style={{ height: '350px', width: '100%' }}>
              <canvas ref={chartRef}></canvas>
          </div>
      </motion.div>
    </motion.div>
  );
}
