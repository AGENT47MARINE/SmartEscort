import React from 'react';
import { User, CheckCircle, Clock as ClockIcon, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import SHdr from './SHdr';
import { 
  IconPoliceEscort, 
  IconVVIPShield, 
  IconMedicalSupport, 
  IconTrafficPatrol,
  IconOriginMarker,
  IconDestinationMarker 
} from './CustomIcons';

const LeftPanel = ({ 
  open, 
  onToggle, 
  origin, 
  setOrigin, 
  destination, 
  setDestination, 
  selectedVehicles, 
  setSelectedVehicles,
  navigate
}) => {
  const LWIDTH = 300;

  const vehicles = [
    { id: 1, icon: <IconPoliceEscort color="#ea580c" />, name: "Lead Escort Alpha", regId: "GJ-01-VV-0001", status: "ready", fuel: 94, range: "580 km" },
    { id: 2, icon: <IconVVIPShield color="#ea580c" />, name: "VVIP Primary Box", regId: "GJ-01-VV-0002", status: "ready", fuel: 88, range: "520 km" },
    { id: 3, icon: <IconPoliceEscort color="#ea580c" />, name: "Rear Guard Beta", regId: "GJ-01-VV-0003", status: "ready", fuel: 91, range: "550 km" },
    { id: 4, icon: <IconMedicalSupport color="#ea580c" />, name: "Medical Support", regId: "GJ-01-VV-0004", status: "standby", fuel: 45, range: "280 km" },
    { id: 5, icon: <IconTrafficPatrol color="#ea580c" />, name: "Traffic Support", regId: "GJ-01-VV-0005", status: "maintenance", fuel: 12, range: "—" },
  ];

  return (
    <>
      <div 
        className="sp overflow-y-auto"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: `${LWIDTH}px`,
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e2e8f0',
          boxShadow: '2px 0 12px rgba(0,0,0,0.04)',
          zIndex: 1000,
          transform: open ? 'translateX(0)' : `translateX(-${LWIDTH}px)`,
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* VVIP Profile Section */}
        <div style={{ 
          padding: '24px 20px', 
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          marginBottom: '32px'
        }}>
          <div className="flex gap-4 items-center" style={{ marginBottom: '28px' }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '10px', 
              background: '#ffffff', 
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <User size={24} color="#ea580c" strokeWidth={2.5} />
            </div>
            <div>
              <h2 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>Hon. CM of Gujarat</h2>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Chief Minister's Office</p>
              <div className="flex gap-2 mt-1.5">
                <span className="badge badge-orange" style={{ minWidth: 'auto', padding: '2px 10px' }}>Z+ Security</span>
                <span className="badge badge-green" style={{ minWidth: 'auto', padding: '2px 10px' }}>Active Op</span>
              </div>
            </div>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '8px' 
          }}>
            {[
              { label: 'Op Code', value: 'ZL-2024' },
              { label: 'Category', value: 'Z+ VIP' },
              { label: 'Dep. Time', value: '14:30' },
              { label: 'ETA', value: '14:58 IST' }
            ].map(stat => (
              <div key={stat.label} style={{ backgroundColor: '#ffffff', padding: '8px', borderRadius: '6px', border: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: '9px', color: '#64748b', textTransform: 'uppercase', marginBottom: '2px' }}>{stat.label}</div>
                <div style={{ fontSize: '12px', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Convoy Planner Section */}
        <div style={{ marginBottom: '32px' }}>
          <SHdr title="Convoy Planner" />
          <div style={{ padding: '14px' }}>
            <div className="flex flex-column gap-4" style={{ display: 'flex', flexDirection: 'column' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <IconOriginMarker size={14} color="#16a34a" /> ORIGIN
                </label>
                <input 
                  className="w-full"
                  value={origin}
                  onChange={e => setOrigin(e.target.value)}
                  style={{ 
                    padding: '10px', 
                    borderRadius: '7px', 
                    border: '1px solid #e2e8f0', 
                    fontSize: '13px',
                    backgroundColor: '#f8fafc',
                    outline: 'none'
                  }} 
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '6px' }}>WAYPOINTS</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {['TCP-1 — Vastrapur Junc.', 'TCP-2 — SG Highway Entry'].map(wp => (
                    <div key={wp} className="flex items-center justify-between" style={{ padding: '8px 10px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-primary)' }}>{wp}</span>
                      <span className="badge badge-orange" style={{ fontSize: '8px', border: 'none', minWidth: '70px' }}>Mandatory</span>
                    </div>
                  ))}
                  <button style={{ 
                    width: '100%', 
                    padding: '8px', 
                    border: '1px dashed #cbd5e1', 
                    borderRadius: '6px', 
                    backgroundColor: 'transparent',
                    color: '#94a3b8',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}>＋ Add Waypoint</button>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <IconDestinationMarker size={14} color="#dc2626" /> DESTINATION
                </label>
                <input 
                  className="w-full"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  style={{ 
                    padding: '10px', 
                    borderRadius: '7px', 
                    border: '1px solid #e2e8f0', 
                    fontSize: '13px',
                    backgroundColor: '#f8fafc',
                    outline: 'none'
                  }} 
                />
              </div>

              {/* AI Prediction Box */}
              <div style={{ 
                background: 'linear-gradient(135deg, #fff7ed, #ffffff)', 
                border: '1px solid #fed7aa', 
                borderRadius: '10px',
                padding: '12px',
                marginTop: '8px'
              }}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={14} color="#ea580c" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#ea580c', letterSpacing: '0.05em' }}>AI ROUTE PREDICTION</span>
                </div>
                <div className="grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { label: 'ETA', value: '28 min', color: '#ea580c' },
                    { label: 'Distance', value: '34 km', color: '#ea580c' },
                    { label: 'Optimal Route', value: 'NH-48', color: '#16a34a' },
                    { label: 'Alt. Delta', value: '+12 min', color: '#94a3b8' }
                  ].map(item => (
                    <div key={item.label}>
                      <div style={{ fontSize: '9px', color: '#94a3b8' }}>{item.label}</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: item.color }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => navigate('route-planning')}
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  background: 'linear-gradient(to right, #ea580c, #f97316)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontWeight: 700, 
                  fontSize: '13px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(234, 88, 12, 0.2)'
                }}
              >
                Generate Optimized Route →
              </button>
            </div>
          </div>
        </div>

        {/* Vehicles Section */}
        <div style={{ marginBottom: '32px' }}>
          <SHdr title="Available Vehicles" badge="5 Fleet" />
          <div style={{ padding: '0 14px 20px 14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {vehicles.map(v => {
                const isSelected = selectedVehicles.includes(v.id);
                return (
                  <div 
                    key={v.id}
                    onClick={() => setSelectedVehicles(s => s.includes(v.id) ? s.filter(x => x !== v.id) : [...s, v.id])}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      border: `1px solid ${isSelected ? '#fb923c' : '#e2e8f0'}`,
                      backgroundColor: isSelected ? '#fff7ed' : '#f8fafc',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: isSelected ? '0 2px 8px rgba(234,88,12,0.1)' : 'none',
                      marginBottom: '8px'
                    }}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: '18px' }}>{v.icon}</span>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 700 }}>{v.name}</div>
                          <div style={{ fontSize: '10px', color: '#64748b', fontFamily: 'var(--font-mono)' }}>{v.regId}</div>
                        </div>
                      </div>
                      <span className={`badge ${v.status === 'ready' ? 'badge-green' : v.status === 'standby' ? 'badge-orange' : 'badge-red'}`} style={{ border: 'none', minWidth: '75px' }}>
                        {v.status}
                      </span>
                    </div>
                    <div className="flex items-center" style={{ marginTop: '12px' }}>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle size={10} color={v.fuel > 50 ? '#16a34a' : '#ea580c'} />
                        <span style={{ fontSize: '10px', color: '#64748b' }}>Fuel: </span>
                        <span style={{ fontSize: '10px', fontWeight: 600, color: v.fuel > 50 ? '#16a34a' : '#ea580c' }}>{v.fuel}%</span>
                      </div>
                      <div style={{ width: '1px', height: '10px', backgroundColor: '#e2e8f0', margin: '0 16px' }} />
                      <div className="flex items-center gap-1.5">
                        <ClockIcon size={10} color="#64748b" />
                        <span style={{ fontSize: '10px', color: '#64748b' }}>Range: </span>
                        <span style={{ fontSize: '10px', fontWeight: 600 }}>{v.range}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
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
          left: open ? `${LWIDTH}px` : '0',
          zIndex: 1001,
          width: '24px',
          height: '48px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderLeft: 'none',
          borderRadius: '0 8px 8px 0',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          color: '#ea580c',
          boxShadow: '2px 0 6px rgba(0,0,0,0.02)'
        }}
      >
        {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </>
  );
};

export default LeftPanel;
