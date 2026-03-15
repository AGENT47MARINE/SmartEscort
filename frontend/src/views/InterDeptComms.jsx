import React, { useState } from 'react';
import { ArrowLeft, Send, Users, Shield, Radio, MessageSquare, Bell, MoreVertical, Terminal } from 'lucide-react';

const InterDeptComms = ({ navigate }) => {
  const [activeChannel, setActiveChannel] = useState('Tactical-1');

  const channels = [
    { id: 'Tactical-1', name: 'Convoy Tactical Ops', members: 12, status: 'Active' },
    { id: 'Traffic-A', name: 'Traffic Control - Ahmedabad', members: 45, status: 'Public' },
    { id: 'Intelligence', name: 'Direct Intel Feed', members: 8, status: 'Secured' },
    { id: 'Med-Link', name: 'Medical Response Unit', members: 15, status: 'Standby' }
  ];

  const messages = [
    { id: 1, sender: 'ACP Sharma', dept: 'Traffic', text: 'Vastrapur Junc. signals set to green corridor. Clear for ZL-VVIP-07.', time: '00:12', type: 'system' },
    { id: 2, sender: 'Escort Lead', dept: 'Security', text: 'Copy that. Convoy is 500m from junction. Maintaining 60kmph.', time: '00:13', type: 'user' },
    { id: 3, sender: 'TCP-2', dept: 'On-Ground', text: 'Perimeter secured. All civilian vehicles diverted to service road.', time: '00:14', type: 'system' },
    { id: 4, sender: 'HQ Control', dept: 'Command', text: 'Alert: Drone surveillance reports crowd gathering near SG Highway Entry. Unit 11 investigating.', time: '00:15', type: 'alert' }
  ];

  return (
    <div style={{ 
      height: '100vh', 
      width: '100vw', 
      backgroundColor: '#0f172a', 
      display: 'flex', 
      flexDirection: 'column',
      color: '#e2e8f0'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '16px 24px',
        backgroundColor: '#1e293b',
        borderBottom: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: '#334155',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#94a3b8'
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: 'white' }}>Inter-Department Comms</h1>
            <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Secure Multi-Agency Coordination Link</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #334155' }}>
                <Radio size={14} color="#ef4444" className="animate-pulse" />
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#ef4444' }}>LIVE COMMS</span>
             </div>
             <MoreVertical size={20} color="#94a3b8" />
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Sidebar: Channels */}
        <div style={{ width: '280px', backgroundColor: '#1e293b', borderRight: '1px solid #334155', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>Operational Units</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {channels.map(ch => (
                <div 
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id)}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: activeChannel === ch.id ? '#334155' : 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '8px', 
                    backgroundColor: activeChannel === ch.id ? '#ea580c' : '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {ch.status === 'Secured' ? <Shield size={14} color="white" /> : <MessageSquare size={14} color="white" />}
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{ch.name}</div>
                    <div style={{ fontSize: '10px', color: '#94a3b8' }}>{ch.members} Participants</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ marginTop: 'auto', padding: '20px', borderTop: '1px solid #334155' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: '#0f172a', borderRadius: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 800 }}>HQ</div>
                <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>Command Center</div>
                    <div style={{ fontSize: '10px', color: '#16a34a' }}>● Online</div>
                </div>
             </div>
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#0f172a' }}>
          <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {messages.map(msg => (
              <div key={msg.id} style={{ 
                maxWidth: '80%', 
                alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px', justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start' }}>
                   <span style={{ fontSize: '11px', fontWeight: 700, color: msg.type === 'alert' ? '#ef4444' : '#ea580c' }}>{msg.sender}</span>
                   <span style={{ fontSize: '9px', padding: '2px 6px', backgroundColor: '#1e293b', borderRadius: '4px', color: '#94a3b8' }}>{msg.dept}</span>
                   <span style={{ fontSize: '10px', color: '#64748b' }}>{msg.time}</span>
                </div>
                <div style={{ 
                  padding: '12px 16px', 
                  borderRadius: '12px', 
                  backgroundColor: msg.type === 'user' ? '#ea580c' : msg.type === 'alert' ? 'rgba(239, 68, 68, 0.1)' : '#1e293b',
                  border: msg.type === 'alert' ? '1px solid #ef4444' : 'none',
                  color: msg.type === 'user' ? 'white' : '#e2e8f0',
                  fontSize: '13px',
                  lineHeight: 1.5
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '24px', backgroundColor: '#1e293b', borderTop: '1px solid #334155' }}>
            <div style={{ position: 'relative' }}>
              <input 
                placeholder="Type your message to all units..."
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  paddingRight: '120px',
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <div style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: '8px' }}>
                 <button style={{ backgroundColor: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '8px' }}><Terminal size={18} /></button>
                 <button style={{ 
                     backgroundColor: '#ea580c', 
                     border: 'none', 
                     color: 'white', 
                     padding: '8px 16px', 
                     borderRadius: '8px',
                     display: 'flex',
                     alignItems: 'center',
                     gap: '8px',
                     fontWeight: 700,
                     fontSize: '13px',
                     cursor: 'pointer'
                 }}>
                    <Send size={14} /> Send
                 </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InterDeptComms;
