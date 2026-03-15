import React from 'react';
import { ArrowLeft, Map as MapIcon, Shield, Navigation, AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';

const RoutePlanning = ({ navigate }) => {

  const routes = [
    { 
      id: 1, 
      name: "Primary Tactical Corridor (Alpha)", 
      distance: "34.2 km", 
      time: "28 min", 
      securityScore: 98, 
      status: "Optimized",
      checkpoints: 12,
      risk: "Low"
    },
    { 
      id: 2, 
      name: "Express Bypass (Beta)", 
      distance: "38.5 km", 
      time: "24 min", 
      securityScore: 85, 
      status: "Alternative",
      checkpoints: 8,
      risk: "Medium"
    },
    { 
      id: 3, 
      name: "Residential Buffer (Gamma)", 
      distance: "32.1 km", 
      time: "42 min", 
      securityScore: 92, 
      status: "Standby",
      checkpoints: 15,
      risk: "Low"
    }
  ];

  return (
    <div style={{ 
      height: '100vh', 
      width: '100vw', 
      backgroundColor: '#f8fafc', 
      display: 'flex', 
      flexDirection: 'column',
      padding: '24px'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: '32px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              color: '#64748b'
            }}
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#1e293b', margin: 0 }}>Route Optimization Engine</h1>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>AI-Assisted Tactical Pathfinding for Z+ Category Convoys</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
             <span className="badge badge-orange" style={{ padding: '6px 16px', fontSize: '12px' }}>Operational Mode: Tactical</span>
             <span className="badge badge-green" style={{ padding: '6px 16px', fontSize: '12px' }}>AI Engine: Active</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Column: Route List & Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', paddingRight: '10px' }}>
          {routes.map(route => (
            <div 
              key={route.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: route.id === 1 ? '2px solid #ea580c' : '1px solid #e2e8f0',
                padding: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {route.id === 1 && (
                <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    right: 0, 
                    backgroundColor: '#ea580c', 
                    color: 'white', 
                    fontSize: '10px', 
                    padding: '4px 12px', 
                    fontWeight: 800,
                    borderBottomLeftRadius: '12px'
                }}>RECOMENDED</div>
              )}
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '8px', 
                        backgroundColor: route.id === 1 ? '#fff7ed' : '#f1f5f9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Navigation size={16} color={route.id === 1 ? '#ea580c' : '#64748b'} />
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>{route.name}</h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                    <div>
                        <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>Distance</div>
                        <div style={{ fontSize: '16px', fontWeight: 600 }}>{route.distance}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>Travel Time</div>
                        <div style={{ fontSize: '16px', fontWeight: 600, color: '#16a34a' }}>{route.time}</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>Sec. Score</div>
                        <div style={{ fontSize: '16px', fontWeight: 600 }}>{route.securityScore}%</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>Risk Level</div>
                        <div style={{ fontSize: '16px', fontWeight: 600, color: route.risk === 'Low' ? '#16a34a' : '#ea580c' }}>{route.risk}</div>
                    </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px', borderLeft: '1px solid #f1f5f9', paddingLeft: '24px' }}>
                  <button style={{ 
                      padding: '10px 20px', 
                      backgroundColor: route.id === 1 ? '#ea580c' : '#f8fafc',
                      color: route.id === 1 ? 'white' : '#64748b',
                      border: route.id === 1 ? 'none' : '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '13px'
                  }}>Deploy Route</button>
                  <button style={{ 
                      padding: '10px 20px', 
                      backgroundColor: 'transparent',
                      color: '#64748b',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '13px'
                  }}>View Analysis</button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Tactical Constraints */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={18} color="#ea580c" /> Deployment Params
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                    { label: 'Corridor Clearance', status: 'Ready', icon: <CheckCircle size={14} color="#16a34a" /> },
                    { label: 'TCP Synchronization', status: 'Pending', icon: <Clock size={14} color="#ea580c" /> },
                    { label: 'Emergency Evac Plan', status: 'Verified', icon: <CheckCircle size={14} color="#16a34a" /> },
                    { label: 'Jammer Coverage', status: 'Active', icon: <Zap size={14} color="#2563eb" /> }
                ].map(param => (
                    <div key={param.label} style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                        <div style={{ flex: 1, fontSize: '13px', fontWeight: 500 }}>{param.label}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700 }}>
                            {param.icon} {param.status}
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <div style={{ backgroundColor: '#1e293b', borderRadius: '16px', padding: '24px', color: 'white' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <AlertTriangle size={18} color="#facc15" />
                <span style={{ fontSize: '14px', fontWeight: 700 }}>Tactical Advisory</span>
             </div>
             <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                High-density traffic detected near Vastrapur Junction. Current AI prediction suggests 4-minute delay. Dynamic signal priority requested from Central Traffic Control.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RoutePlanning;
