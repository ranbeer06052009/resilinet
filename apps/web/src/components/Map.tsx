import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export const MapView: React.FC = () => {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden glass-panel border border-slate-700/50 z-0 relative">
      <MapContainer center={[37.7749, -122.4194]} zoom={13} style={{ height: '100%', width: '100%', background: 'transparent' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <Marker position={[37.7749, -122.4194]}>
          <Popup>
            <div className="text-slate-900 font-semibold">San Francisco Command Center</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};
