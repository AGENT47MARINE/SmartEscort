import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Fix for default marker icons in Leaflet + React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Mock Data for markers
const policeStations = [
  { name: "Vastrapur Police Station", lat: 23.0317, lng: 72.5851 },
  { name: "Chandlodia Police Station", lat: 23.0567, lng: 72.5856 },
  { name: "Gandhinagar Sector 21 PS", lat: 23.2156, lng: 72.6369 },
  { name: "Sarkhej Police Station", lat: 23.0732, lng: 72.5098 }
];

const trafficPosts = [
  { name: "SG Highway Traffic Post", officer: "SI R. Patel", lat: 23.0419, lng: 72.5311 },
  { name: "Sola Cross Road Post", officer: "SI K. Sharma", lat: 23.0673, lng: 72.5562 },
  { name: "Koba Circle Post", officer: "HC D. Mehta", lat: 23.1091, lng: 72.5874 },
  { name: "Infocity Post", officer: "SI A. Desai", lat: 23.1843, lng: 72.6312 }
];

const tcps = [
  { name: "TCP-1 | Vastrapur Junction", lat: 23.0501, lng: 72.5398 },
  { name: "TCP-2 | SG Highway Entry", lat: 23.0921, lng: 72.5712 },
  { name: "TCP-3 | Gandhinagar Gate", lat: 23.1654, lng: 72.6201 }
];

// Helper to update map view
const MapAutoCenter = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};

const ConvoyMap = ({ overlays, routeData }) => {
  const [mapCenter, setMapCenter] = useState([23.11, 72.60]);
  
  // Custom Marker Icons using DivIcon for premium feel
  const createDivIcon = (color) => L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });

  const tcpIcon = L.divIcon({
    className: 'custom-tcp-icon',
    html: `<div style="background-color: #ea580c; width: 14px; height: 14px; transform: rotate(45deg); border: 1px solid #fed7aa; box-shadow: 0 0 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });

  // Mock route polyline (since we don't have a real routing engine for Leaflet easily integrated without an API key or complex setup)
  // In a real app, one would use Leaflet Routing Machine or OSRM.
  const routePoints = [
    [23.0225, 72.5714], // Origin
    [23.0501, 72.5398], // TCP-1
    [23.0921, 72.5712], // TCP-2
    [23.1654, 72.6201], // TCP-3
    [23.2156, 72.6369]  // Destination
  ];

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      <MapContainer 
        center={mapCenter} 
        zoom={12} 
        zoomControl={false} 
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapAutoCenter center={mapCenter} />

        {/* Route Polyline */}
        <Polyline 
          positions={routePoints} 
          pathOptions={{ 
            color: '#ea580c', 
            weight: 5, 
            opacity: 0.8,
            dashArray: '10, 10',
            lineJoin: 'round'
          }} 
        />

        {/* Police Stations Overlay */}
        {overlays.police && policeStations.map((ps, idx) => (
          <CircleMarker 
            key={`ps-${idx}`}
            center={[ps.lat, ps.lng]}
            pathOptions={{ color: '#2563eb', fillColor: '#2563eb', fillOpacity: 1, weight: 2, borderColor: '#ffffff' }}
            radius={6}
          >
            <Popup>
              <div style={{ color: '#2563eb', fontWeight: 700, fontSize: '10px' }}>POLICE STATION</div>
              <div style={{ fontWeight: 600 }}>{ps.name}</div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Personnel Overlay */}
        {overlays.personnel && trafficPosts.map((tp, idx) => (
          <CircleMarker 
            key={`tp-${idx}`}
            center={[tp.lat, tp.lng]}
            pathOptions={{ color: '#16a34a', fillColor: '#16a34a', fillOpacity: 1, weight: 2, borderColor: '#ffffff' }}
            radius={5}
          >
            <Popup>
              <div style={{ color: '#16a34a', fontWeight: 700, fontSize: '10px' }}>TRAFFIC POST</div>
              <div style={{ fontWeight: 600 }}>{tp.name}</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>{tp.officer}</div>
            </Popup>
          </CircleMarker>
        ))}

        {/* TCP Checkpoints */}
        {tcps.map((tcp, idx) => (
          <Marker 
            key={`tcp-${idx}`}
            position={[tcp.lat, tcp.lng]}
            icon={tcpIcon}
          >
            <Popup>
              <div style={{ color: '#ea580c', fontWeight: 700, fontSize: '10px' }}>TCP CHECKPOINT</div>
              <div style={{ fontWeight: 600 }}>{tcp.name}</div>
              <div style={{ fontSize: '10px', color: '#16a34a', fontWeight: 700 }}>ACTIVE</div>
            </Popup>
          </Marker>
        ))}

        {/* Origin Marker */}
        <CircleMarker 
          center={[23.0225, 72.5714]}
          pathOptions={{ color: '#ffffff', fillColor: '#16a34a', fillOpacity: 1, weight: 3 }}
          radius={8}
        >
          <Popup>
            <div style={{ fontWeight: 700 }}>Origin</div>
            <div style={{ fontSize: '12px' }}>Raj Bhavan, Ahmedabad</div>
          </Popup>
        </CircleMarker>

        {/* Destination Marker */}
        <CircleMarker 
          center={[23.2156, 72.6369]}
          pathOptions={{ color: '#ffffff', fillColor: '#dc2626', fillOpacity: 1, weight: 3 }}
          radius={8}
        >
          <Popup>
            <div style={{ fontWeight: 700 }}>Destination</div>
            <div style={{ fontSize: '12px' }}>Secretariat, Gandhinagar</div>
          </Popup>
        </CircleMarker>

      </MapContainer>
    </div>
  );
};

export default ConvoyMap;
