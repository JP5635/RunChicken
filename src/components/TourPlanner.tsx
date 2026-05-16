import React, { useState } from 'react';
import type { Restaurant, TourStop, FoodTour } from '../types';
import { ChevronLeft, Map as MapIcon, ArrowDown } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface TourPlannerProps {
  selectedRestaurants: Restaurant[];
  onBack: () => void;
  onSave: (tour: FoodTour) => void;
}

export const TourPlanner: React.FC<TourPlannerProps> = ({ selectedRestaurants, onBack, onSave }) => {
  const [stops] = useState<TourStop[]>(
    selectedRestaurants.map(r => ({ restaurant: r }))
  );
  const [title, setTitle] = useState('오늘의 미식 탐방');

  const handleSave = () => {
    onSave({
      title,
      stops,
      date: new Date().toLocaleDateString()
    });
  };

  // Calculate center of map based on stops
  const center: [number, number] = stops.length > 0 
    ? [stops[0].restaurant.lat, stops[0].restaurant.lng]
    : [37.4979, 127.0276];

  // Path coordinates for the polyline
  const pathPositions: [number, number][] = stops.map(s => [s.restaurant.lat, s.restaurant.lng]);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', width: '100%', margin: '0 auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '24px' }}>
        <ChevronLeft size={20} /> 돌아가기
      </button>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>탐방 코스 및 경로</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>지도에서 경로를 확인하고 코스를 완성하세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr', gap: '24px' }}>
        
        {/* Left: Map */}
        <div className="glass" style={{ height: '450px', borderRadius: '24px', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
          <MapContainer center={center} zoom={15} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {stops.map((stop, index) => (
              <Marker key={stop.restaurant.id} position={[stop.restaurant.lat, stop.restaurant.lng]}>
                <Popup>
                  <strong>{index + 1}. {stop.restaurant.name}</strong><br/>
                  {stop.restaurant.tags[0]}
                </Popup>
              </Marker>
            ))}
            <Polyline positions={pathPositions} color="var(--primary)" weight={4} opacity={0.6} dashArray="10, 10" />
          </MapContainer>
        </div>

        {/* Right: List & Controls */}
        <div>
          <div className="input-group">
            <label>코스 이름</label>
            <input 
              type="text" 
              className="input-field" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px', maxHeight: '300px', overflowY: 'auto', paddingRight: '8px' }}>
            {stops.map((stop, index) => (
              <React.Fragment key={stop.restaurant.id}>
                <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '12px', gap: '12px', background: 'white' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: 'white' }}>
                    {index + 1}
                  </div>
                  <img src={stop.restaurant.image} alt={stop.restaurant.name} style={{ width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{stop.restaurant.name}</h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stop.restaurant.tags[0]}</p>
                  </div>
                </div>
                {index < stops.length - 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '2px' }}>
                    <ArrowDown size={16} color="var(--glass-border)" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <button onClick={handleSave} className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <MapIcon size={20} /> 코스 완성 및 공유하기
          </button>
        </div>
      </div>
    </div>
  );
};
