import React, { useState, useEffect } from 'react';
import ConvoyMap from './ConvoyMap';
import SearchBar from './SearchBar';
import NotificationBell from './NotificationBell';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';
import { Layers, Zap, Map as MapIcon, Cloud, Navigation, Shield, Users, Radio } from 'lucide-react';
import { IconSun, IconCloudRefined } from './CustomIcons';

const VVIPDashboard = ({ navigate }) => {
  // --- States ---
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [clock, setClock] = useState(new Date());
  const [threatLevel, setThreatLevel] = useState("BRAVO");
  const [overlays, setOverlays] = useState({ police: true, personnel: true });
  const [mapStyle, setMapStyle] = useState('light');
  const [selectedVehicles, setSelectedVehicles] = useState([1, 2, 3]);
  const [convoyProgress, setConvoyProgress] = useState(42);
  const [origin, setOrigin] = useState("Raj Bhavan, Ahmedabad");
  const [destination, setDestination] = useState("Secretariat, Gandhinagar");
  const [notifOpen, setNotifOpen] = useState(false);
  // --- Real-time Simulations ---
  useEffect(() => {
    const clockTimer = setInterval(() => setClock(new Date()), 1000);
    const progressTimer = setInterval(() => {
      setConvoyProgress(p => p < 100 ? p + 0.1 : 100);
    }, 1000);

    return () => {
      clearInterval(clockTimer);
      clearInterval(progressTimer);
    };
  }, []);

  // --- Mock Notifications ---
  const [clearanceAlerts, setClearanceAlerts] = useState([
    { id: 1, type: "ambulance", tag: "AMBULANCE", message: "Ambulance GJ-05-9821 requesting corridor clearance — NH-48 towards VS Hospital.", time: "14:24:03", read: false },
    { id: 2, type: "firetruck", tag: "FIRE DEPT", message: "Fire Engine Unit 04 responding to Sector 12. Requesting signal priority.", time: "14:22:15", read: false },
    { id: 3, type: "police", tag: "POLICE", message: "Security Escort Unit 11 joining ZL-VVIP-07 at TCP-2. Operational link ready.", time: "14:20:44", read: true },
    { id: 4, type: "traffic", tag: "TRAFFIC", message: "Vastrapur Junc. reported clear of civilian traffic. Ready for corridor passage.", time: "14:18:30", read: true },
    { id: 5, type: "ambulance", tag: "AMBULANCE", message: "Ambulance GJ-03-4412 cleared passage at SG Highway Entry.", time: "14:15:10", read: true },
  ]);

  // --- Helpers ---
  // API key connection logic removed as per user request

  return (
    <div className="h-full w-full relative flex flex-column overflow-hidden" style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw' }}>
      
      {/* Top Bar */}
      <div className="z-30" style={{ 
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        height: '56px', 
        backgroundColor: '#ffffff', 
        borderBottom: '1px solid #e2e8f0',
        padding: '0 20px',
        flexShrink: 0
      }}>
        {/* Branding (Left) */}
        <div className="flex items-center" style={{ gap: '16px' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '10px',
            backgroundColor: '#fff7ed',
            border: '1px solid #fed7aa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <svg viewBox="0 0 100 100" style={{ width: '28px', height: '28px' }}>
              <path 
                d="M 62.0 0.0 L 66.6 1.4 L 66.8 2.6 L 72.1 4.2 L 77.0 3.9 L 78.9 5.4 L 78.4 8.6 L 82.4 10.4 L 83.1 13.5 L 85.4 16.3 L 87.4 20.2 L 90.9 21.1 L 93.9 22.6 L 96.8 24.6 L 100.0 29.1 L 97.8 33.4 L 94.0 36.0 L 95.5 36.8 L 97.5 37.7 L 94.5 38.4 L 95.4 41.9 L 95.8 44.1 L 90.6 47.6 L 90.4 50.7 L 92.9 51.6 L 95.5 51.2 L 98.7 51.3 L 94.6 52.5 L 91.1 55.7 L 87.4 57.8 L 91.1 60.2 L 92.1 64.4 L 89.5 66.8 L 85.2 65.7 L 84.1 66.6 L 83.8 70.6 L 83.1 73.0 L 80.3 73.1 L 78.8 72.5 L 77.9 71.0 L 76.1 72.8 L 72.9 74.1 L 75.6 69.5 L 74.7 64.3 L 71.6 56.4 L 71.7 51.3 L 71.4 49.1 L 71.6 44.5 L 74.9 40.3 L 69.3 38.7 L 64.9 43.6 L 65.5 48.9 L 63.1 54.6 L 61.2 57.4 L 59.8 58.2 L 58.2 58.5 L 57.2 59.2 L 55.7 60.1 L 52.0 62.1 L 47.4 63.6 L 42.7 64.8 L 39.3 63.6 L 37.5 63.1 L 32.5 60.2 L 17.2 45.6 L 11.8 40.0 L 13.2 36.6 L 13.8 37.5 L 15.2 37.3 L 15.2 37.9 L 14.8 40.1 L 17.5 39.2 L 21.2 37.8 L 23.4 37.5 L 24.6 36.8 L 25.4 36.4 L 27.2 36.4 L 28.0 35.8 L 27.9 35.5 L 28.4 35.4 L 31.1 34.5 L 32.1 32.9 L 35.2 29.2 L 35.3 29.8 L 35.1 30.7 L 36.1 30.1 L 36.4 29.3 L 36.4 28.7 L 39.2 24.1 L 34.9 24.2 L 32.3 25.2 L 31.0 27.1 L 29.4 28.5 L 29.9 28.9 L 27.2 29.6 L 23.9 30.8 L 21.6 30.7 L 19.9 30.9 L 18.9 30.8 L 15.5 30.1 L 12.6 28.5 L 6.4 23.6 L 6.2 22.5 L 2.7 20.6 L 0.0 18.1 L 8.7 8.2 L 30.9 6.6 L 42.2 7.8 L 44.9 1.2 L 55.1 0.9 L 60.6 0.9 L 76.6 71.4 Z" 
                fill="#ea580c" 
                stroke="#c2410c" 
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>VVIP Convoy Command</h1>
            <p style={{ fontSize: '10px', color: 'var(--text-muted)', margin: 0 }}>Gujarat Police · Mobility Intelligence Platform</p>
          </div>
          
          <div style={{ marginLeft: '12px', borderLeft: '1px solid #e2e8f0', paddingLeft: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              display: 'flex', 
              backgroundColor: '#f8fafc', 
              borderRadius: '8px', 
              padding: '2px',
              border: '1px solid #e2e8f0'
            }}>
              {['light', 'live'].map((style) => (
                <button
                  key={style}
                  onClick={() => setMapStyle(style)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    backgroundColor: mapStyle === style ? '#ea580c' : 'transparent',
                    backgroundColor: mapStyle !== style ? '#ea580c' : 'transparent',
                    color: mapStyle !== style ? '#ffffff' : '#64748b',
                    boxShadow: mapStyle !== style ? '0 4px 12px rgba(234, 88, 12, 0.2)' : 'none',
                  }}
                >
                  {style}
                </button>
              ))}
            </div>
            <span style={{ fontSize: '9px', color: '#94a3b8', fontWeight: 600 }}>MAP VIEW</span>
          </div>
        </div>

        {/* Search Bar (Center) */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
          <SearchBar onSelect={(item) => console.log("Selected:", item)} />
          <button 
            onClick={() => navigate('comms')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: '#1e293b',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '12px',
              transition: 'all 0.2s',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <Radio size={14} /> COMMS
          </button>
        </div>

        {/* Status Strip (Right) */}
        <div className="flex items-center gap-4" style={{ justifySelf: 'end' }}>
          <div className="flex items-center" style={{ gap: '28px' }}>
             <div className="flex gap-4 mt-2">
                <span className="badge badge-orange" style={{ minWidth: 'auto', padding: '2px 8px', fontSize: '10px' }}>Z+ Security</span>
                <span className="badge badge-green" style={{ minWidth: 'auto', padding: '2px 8px', fontSize: '10px' }}>Active Op</span>
              </div>
             <div className="flex items-center" style={{ gap: '6px' }}>
               <span style={{ fontSize: '13px', fontWeight: 800, color: '#16a34a' }}>18</span>
               <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 500 }}>On Duty</span>
             </div>
          </div>

          <div className="flex items-center p-1" style={{ backgroundColor: '#f1f5f9', borderRadius: '20px' }}>
            {["ALPHA", "BRAVO", "CHARLIE"].map(lvl => (
              <button
                key={lvl}
                onClick={() => setThreatLevel(lvl)}
                style={{
                  padding: '4px 10px',
                  fontSize: '9px',
                  fontWeight: 800,
                  borderRadius: '16px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: threatLevel === lvl ? (lvl === 'ALPHA' ? '#dc2626' : lvl === 'BRAVO' ? '#ea580c' : '#2563eb') : 'transparent',
                  color: threatLevel === lvl ? 'white' : '#64748b',
                  transition: 'all 0.2s'
                }}
              >
                {lvl}
              </button>
            ))}
          </div>

          <NotificationBell 
            alerts={clearanceAlerts} 
            open={notifOpen} 
            onToggle={() => setNotifOpen(!notifOpen)} 
          />

          <div className="flex items-center gap-3" style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {clock.toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
              <div style={{ fontSize: '9px', color: '#94a3b8' }}>
                {clock.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })}
              </div>
            </div>
            <div className="animate-pulse" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#16a34a', boxShadow: '0 0 0 4px rgba(22, 163, 74, 0.1)' }} />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative" style={{ flex: 1 }}>
        <ConvoyMap 
          overlays={overlays}
          routeData={{ origin, destination }}
          mapStyle={mapStyle}
        />

        {/* Map HUD Elements */}
        {/* Weather Bar */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(8px)',
          padding: '8px 16px',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          zIndex: 1100,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '11px',
          fontWeight: 600,
          color: '#1e293b'
        }}>
          <div className="flex items-center gap-1"><IconCloudRefined size={14} color="#2563eb" /> <IconSun size={14} /> 34°C</div>
          <div style={{ width: '1px', height: '12px', backgroundColor: '#e2e8f0' }} />
          <div className="flex items-center gap-1">Wind 14 km/h NE</div>
          <div style={{ width: '1px', height: '12px', backgroundColor: '#e2e8f0' }} />
          <div className="flex items-center gap-1">Vis 12 km</div>
          <div style={{ width: '1px', height: '12px', backgroundColor: '#e2e8f0' }} />
          <div style={{ color: '#16a34a', fontWeight: 700 }}>CLEAR CONDITIONS</div>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1100,
          display: 'flex',
          gap: '12px'
        }}>
          <button
            onClick={() => setOverlays(o => ({ ...o, police: !o.police }))}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: overlays.police ? '#2563eb' : '#ffffff',
              border: `1px solid ${overlays.police ? '#2563eb' : '#e2e8f0'}`,
              color: overlays.police ? '#ffffff' : '#64748b',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Shield size={14} /> Police Stn.
          </button>
          <button
            onClick={() => setOverlays(o => ({ ...o, personnel: !o.personnel }))}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: overlays.personnel ? '#16a34a' : '#ffffff',
              border: `1px solid ${overlays.personnel ? '#16a34a' : '#e2e8f0'}`,
              color: overlays.personnel ? '#ffffff' : '#64748b',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Users size={14} /> Personnel
          </button>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '24px',
          right: rightOpen ? '322px' : '24px',
          backgroundColor: 'rgba(30, 41, 59, 0.8)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: '6px',
          fontSize: '10px',
          fontFamily: 'var(--font-mono)',
          zIndex: 1100,
          transition: 'right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Navigation size={10} color="#fb923c" />
          <span>23.0225°N · 72.5714°E · AHM–GNR</span>
        </div>

        {/* Panels */}
        <LeftPanel 
          open={leftOpen} 
          onToggle={() => setLeftOpen(!leftOpen)}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          selectedVehicles={selectedVehicles}
          setSelectedVehicles={setSelectedVehicles}
          navigate={navigate}
        />

        <RightPanel 
          open={rightOpen} 
          onToggle={() => setRightOpen(!rightOpen)}
          convoyProgress={convoyProgress}
          alerts={clearanceAlerts}
        />
      </div>
    </div>
  );
};

export default VVIPDashboard;
