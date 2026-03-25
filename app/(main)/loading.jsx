export default function Loading() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="animate-shimmer" style={{ width: '40%', height: '2.5rem', borderRadius: 'var(--radius-md)' }}></div>
      <div className="dashboard-grid">
        <div className="glass-panel animate-shimmer" style={{ height: '120px' }}></div>
        <div className="glass-panel animate-shimmer" style={{ height: '120px' }}></div>
        <div className="glass-panel animate-shimmer" style={{ height: '120px' }}></div>
      </div>
      <div className="glass-panel animate-shimmer" style={{ height: '350px' }}></div>
    </div>
  );
}
