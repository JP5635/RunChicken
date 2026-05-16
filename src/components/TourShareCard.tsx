import React from 'react';
import type { FoodTour } from '../types';
import { Download, Share2, ChevronLeft, MapPin } from 'lucide-react';

interface TourShareCardProps {
  tour: FoodTour;
  onBack: () => void;
}

export const TourShareCard: React.FC<TourShareCardProps> = ({ tour, onBack }) => {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '450px', width: '100%', margin: '0 auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '16px' }}>
        <ChevronLeft size={20} /> 수정하기
      </button>

      {/* Story Style Card */}
      <div id="share-card" className="glass" style={{ 
        aspectRatio: '9/16', 
        width: '100%', 
        padding: '40px 30px', 
        position: 'relative', 
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #1A1A1A 0%, #0A0A0B 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Background Accent */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(100px)', opacity: 0.15 }}></div>
        <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '300px', height: '300px', background: 'var(--accent)', filter: 'blur(100px)', opacity: 0.1 }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '8px' }}>{tour.title}</h1>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '2px' }}>RUNCHICKEN TOUR • {tour.date}</p>
        </div>

        <div style={{ flex: 1, marginTop: '40px', position: 'relative' }}>
          {/* Connecting Line */}
          <div style={{ position: 'absolute', left: '20px', top: '20px', bottom: '20px', width: '2px', background: 'linear-gradient(to bottom, var(--primary), var(--accent))', opacity: 0.3, borderStyle: 'dashed', borderWidth: '1px' }}></div>

          {tour.stops.map((stop, index) => (
            <div key={stop.restaurant.id} style={{ display: 'flex', gap: '20px', marginBottom: '32px', position: 'relative' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--bg)', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, fontWeight: 800 }}>
                {index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <img src={stop.restaurant.image} alt={stop.restaurant.name} style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '4px' }}>{stop.restaurant.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <MapPin size={12} /> {stop.restaurant.tags[0]}
                    </div>
                    <div style={{ marginTop: '8px', color: 'var(--accent)', fontSize: '0.9rem' }}>
                      {'★'.repeat(Math.floor(stop.restaurant.rating))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'auto', padding: '20px 0' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '4px' }}>RunChicken</div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>SCAN TO JOIN THE TOUR</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <button className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Download size={18} /> 이미지 저장
        </button>
        <button className="glass" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Share2 size={18} /> 링크 공유
        </button>
      </div>
    </div>
  );
};
