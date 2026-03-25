"use client";

import { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { useTheme } from '../../../components/ThemeProvider';
import { motion } from 'framer-motion';
import { Activity, LayoutDashboard } from '../../../components/Icons';

export default function Reports() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const { isDarkMode } = useTheme();
  const [filter, setFilter] = useState('weekly');

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    Chart.defaults.color = isDarkMode ? '#94a3b8' : '#64748b';
    Chart.defaults.font.family = "'Inter', sans-serif";

    const data = filter === 'weekly' 
      ? [4.5, 3.2, 5.1, 4.8, 2.5, 6.0, 4.2] 
      : [0.5, 1.2, 0.8, 1.1, 0.4, 0.2, 0];
      
    const labels = filter === 'weekly' 
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] 
      : ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM'];

    chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Screen Time (Hours)',
                data: data,
                borderColor: isDarkMode ? '#8b5cf6' : '#6366f1',
                backgroundColor: isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: isDarkMode ? '#8b5cf6' : '#6366f1',
                pointBorderColor: isDarkMode ? '#1e293b' : '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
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
  }, [isDarkMode, filter]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>Activity Reports</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Detailed insights into screen time usage.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
          <button onClick={() => setFilter('daily')} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: filter === 'daily' ? 'var(--primary)' : 'transparent', color: filter === 'daily' ? 'white' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 500, transition: 'var(--transition)' }}>Daily</button>
          <button onClick={() => setFilter('weekly')} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: filter === 'weekly' ? 'var(--primary)' : 'transparent', color: filter === 'weekly' ? 'white' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 500, transition: 'var(--transition)' }}>Weekly</button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', borderRadius: '12px' }}><Activity size={24} /></div>
                <div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Average {filter === 'daily' ? 'Hourly' : 'Daily'} Usage</p>
                    <h4 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{filter === 'daily' ? '45m' : '4h 12m'}</h4>
                </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>↓ 12%</span> 
                vs last {filter === 'daily' ? 'day' : 'week'}
            </p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary)', borderRadius: '12px' }}><LayoutDashboard size={24} /></div>
                <div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Most Used Category</p>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Entertainment</h4>
                </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Accounts for 65% of total time</p>
        </div>
      </div>

      <div className="glass-panel" style={{ marginTop: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Usage Trend</h3>
          <div className="chart-container" style={{ height: '350px', width: '100%' }}>
              <canvas ref={chartRef}></canvas>
          </div>
      </div>
    </motion.div>
  );
}
