import React from 'react';
import type { Restaurant } from '../types';
import { ChevronLeft, Share2, MapPin } from 'lucide-react';

interface LikedRestaurantsProps {
  likedList: Restaurant[];
  onBack: () => void;
}

export const LikedRestaurants: React.FC<LikedRestaurantsProps> = ({ likedList, onBack }) => {
  const shareList = () => {
    alert('맛집 리스트 공유 링크가 복사되었습니다!');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', width: '100%', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <ChevronLeft size={20} /> 돌아가기
        </button>
        <button onClick={shareList} className="glass" style={{ padding: '8px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
          <Share2 size={16} /> 리스트 공유
        </button>
      </div>

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '24px' }}>내가 찜한 맛집</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {likedList.length > 0 ? likedList.map((res) => (
          <div key={res.id} className="glass" style={{ display: 'flex', overflow: 'hidden', height: '100px' }}>
            <img src={res.image} alt={res.name} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{res.name}</h3>
                <span style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>★ {res.rating}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                <MapPin size={12} /> {res.tags[0]} 전문점
              </div>
            </div>
          </div>
        )) : (
          <div className="glass" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
            아직 찜한 식당이 없습니다. 스와이프를 시작해보세요!
          </div>
        )}
      </div>
    </div>
  );
};
