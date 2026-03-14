import React from 'react';

const SHdr = ({ title, badge, badgeColor = "orange" }) => {
  const colorMap = {
    orange: "badge-orange",
    green: "badge-green",
    red: "badge-red",
    blue: "badge-blue"
  };

  return (
    <div className="flex items-center justify-between" style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 2, 
      backgroundColor: '#ffffff', 
      padding: '12px 14px',
      borderBottom: '1px solid #f1f5f9'
    }}>
      <div className="flex items-center gap-2">
        <div style={{ 
          width: '3px', 
          height: '14px', 
          backgroundColor: 'var(--primary-orange)', 
          borderRadius: '2px' 
        }} />
        <h3 style={{ 
          fontSize: '11px', 
          fontWeight: 700, 
          letterSpacing: '0.05em', 
          color: 'var(--text-primary)',
          textTransform: 'uppercase'
        }}>{title}</h3>
      </div>
      {badge && <span className={`badge ${colorMap[badgeColor]}`}>{badge}</span>}
    </div>
  );
};

export default SHdr;
