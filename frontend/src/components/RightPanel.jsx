import React from 'react';
import { Activity, Shield, Users, AlertTriangle, ChevronRight, MessageSquare, ChevronLeft } from 'lucide-react';
import SHdr from './SHdr';
import { IconRouteArrow, IconArrowRight } from './CustomIcons';

const RightPanel = ({ open, onToggle, convoyProgress, alerts }) => {
  const RWIDTH = 290;

  const stats = [
    { label: "Active Convoys", val: "3", color: "#ea580c", bg: "#fff7ed" },
    { label: "TCP Deployed", val: "12", color: "#16a34a", bg: "#f0fdf4" },
    { label: "Alerts", val: "2", color: "#dc2626", bg: "#fef2f2" },
    { label: "On Duty", val: "18", color: "#2563eb", bg: "#eff6ff" },
  ];

  const tcps = [
    { name: "TCP-1", loc: "Vastrapur Junc.", status: "ACTIVE" },
    { name: "TCP-2", loc: "SG Highway Entry", status: "ACTIVE" },
    { name: "TCP-3", loc: "Gandhinagar Gate", status: "ACTIVE" },
    { name: "TCP-4", loc: "Infocity Circle", status: "PENDING" },
  ];

  const agencies = [
    { name: "Ahmedabad Traffic CP", officer: "DCP Raghuveer Singh", online: true },
    { name: "Gujarat Police HQ", officer: "SP Vivek Mishra", online: true },
    { name: "Security Escort Unit", officer: "Comdt. R. Joshi", online: true },
    { name: "Gandhinagar Traffic", officer: "PI Haresh Patel", online: false },
  ];

  return (
    <>
      <div 
        className="sp overflow-y-auto"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: `${RWIDTH}px`,
          backgroundColor: '#ffffff',
          borderLeft: '1px solid #e2e8f0',
          boxShadow: '-2px 0 12px rgba(0,0,0,0.04)',
          zIndex: 1000,
          transform: open ? 'translateX(0)' : `translateX(${RWIDTH}px)`,
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Stats Grid Section */}
        <div style={{ 
          padding: '14px', 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '8px',
          marginBottom: '32px'
        }}>
          {stats.map(s => (
            <div key={s.label} style={{ padding: '12px', backgroundColor: s.bg, borderRadius: '10px' }}>
              <div style={{ fontSize: '22px', fontWeight: 700, color: s.color, fontFamily: 'var(--font-mono)' }}>{s.val}</div>
              <div style={{ fontSize: '9px', color: '#64748b', textTransform: 'uppercase', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Active Convoys Section */}
        <div style={{ marginBottom: '32px' }}>
          <SHdr title="Active Convoys" badge="LIVE" />
          <div style={{ padding: '12px 14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Animated Convoy */}
              <div style={{ 
                padding: '12px', 
                border: '1px solid #e2e8f0', 
                borderLeft: '3px solid #ea580c', 
                borderRadius: '8px',
                backgroundColor: '#fff'
              }}>
                <div className="flex justify-between items-center mb-2">
                  <span style={{ fontSize: '11px', fontWeight: 700 }}>ZL-VVIP-07</span>
                  <span className="badge badge-orange" style={{ border: 'none' }}>En Route</span>
                </div>
                <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <IconRouteArrow size={10} color="#ea580c" /> Raj Bhavan <IconArrowRight size={10} color="#94a3b8" /> Secretariat
                </div>
                <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
                  <div style={{ width: `${convoyProgress}%`, height: '100%', background: 'linear-gradient(to right, #ea580c, #f97316)', transition: 'width 0.6s linear' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ fontSize: '10px', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>{Math.floor(convoyProgress)}% Complete</span>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: '#ea580c' }}>ETA: {Math.max(0, Math.round((100 - convoyProgress) * 0.28))} min</span>
                </div>
              </div>

              {/* Static Convoys */}
              <div style={{ padding: '12px', border: '1px solid #e2e8f0', borderLeft: '3px solid #ea580c', borderRadius: '8px' }}>
                <div className="flex justify-between items-center mb-2">
                  <span style={{ fontSize: '11px', fontWeight: 700 }}>ZL-VVIP-04</span>
                  <span className="badge badge-orange" style={{ border: 'none' }}>En Route</span>
                </div>
                <div style={{ fontSize: '10px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <IconRouteArrow size={10} color="#ea580c" /> Airport <IconArrowRight size={10} color="#94a3b8" /> Circuit House
                </div>
                <div style={{ height: '6px', backgroundColor: '#f1f5f9', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
                  <div style={{ width: `78%`, height: '100%', background: '#ea580c' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ fontSize: '10px', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>78% Complete</span>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: '#ea580c' }}>ETA: 6 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TCP Status Section */}
        <div style={{ marginBottom: '32px' }}>
          <SHdr title="TCP Checkpoints" />
          <div style={{ padding: '0 14px 14px 14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {tcps.map(tcp => (
                <div key={tcp.name} className="flex items-center justify-between" style={{ padding: '8px 10px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700 }}>{tcp.name}</div>
                    <div style={{ fontSize: '9px', color: '#64748b' }}>{tcp.loc}</div>
                  </div>
                  <span className={`badge ${tcp.status === 'ACTIVE' ? 'badge-green' : 'badge-blue'}`} style={{ border: 'none' }}>{tcp.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agency Coord Section */}
        <div style={{ marginBottom: '32px' }}>
          <SHdr title="Agency Coordination" />
          <div style={{ padding: '0 14px 14px 14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {agencies.map(a => (
                <div key={a.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: a.online ? '#16a34a' : '#94a3b8' }} />
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600 }}>{a.name}</div>
                      <div style={{ fontSize: '9px', color: '#94a3b8' }}>{a.officer}</div>
                    </div>
                  </div>
                  <button style={{ 
                    padding: '4px 8px', 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '4px', 
                    fontSize: '9px', 
                    fontWeight: 700, 
                    color: '#2563eb',
                    cursor: 'pointer'
                  }}>COMM</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clearance Feed Section */}
        <div style={{ marginBottom: '32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <SHdr title="Clearance Feed" badge="Live" badgeColor="red" />
          <div className="sp" style={{ padding: '0 14px 20px 14px', flex: 1, overflowY: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {alerts && alerts.slice(0, 3).map(alert => (
                <div key={alert.id} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2' }}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="badge badge-red" style={{ fontSize: '8px', border: 'none', minWidth: 'auto', padding: '1px 8px' }}>{alert.tag}</span>
                    <span style={{ fontSize: '9px', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>{alert.time}</span>
                  </div>
                  <p style={{ fontSize: '11px', color: '#1e293b', lineHeight: '1.4', marginBottom: '8px' }}>{alert.message}</p>
                  <div className="flex gap-2">
                    <button className="badge badge-green" style={{ border: 'none', cursor: 'pointer', padding: '3px 8px' }}>Approve</button>
                    <button className="badge badge-red" style={{ border: 'none', cursor: 'pointer', padding: '3px 8px' }}>Defer</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          right: open ? `${RWIDTH}px` : '0',
          zIndex: 1001,
          width: '24px',
          height: '48px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRight: 'none',
          borderRadius: '8px 0 0 8px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          color: '#ea580c',
          boxShadow: '-2px 0 6px rgba(0,0,0,0.02)'
        }}
      >
        {open ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </>
  );
};

export default RightPanel;
