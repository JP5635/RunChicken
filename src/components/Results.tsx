import React from 'react';
import type { Restaurant, RestaurantGroupStats } from '../types';
import { Trophy, RefreshCw, Map as MapIcon, Ban, ThumbsUp } from 'lucide-react';

interface ResultsProps {
  picks: Restaurant[];
  groupStats: Record<string, RestaurantGroupStats>;
  onRestart: () => void;
  onPlanTour: () => void;
}

export const Results: React.FC<ResultsProps> = ({ picks, groupStats, onRestart, onPlanTour }) => {
  // We assume a group size of around 8 for visualization max
  const maxGroupSize = 10;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', width: '100%', margin: '0 auto', padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Trophy size={64} color="var(--accent)" style={{ marginBottom: '16px' }} />
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '10px' }}>오늘의 픽!</h1>
        <p style={{ color: 'var(--text-muted)' }}>우리 그룹의 선호도와 식단 제한 현황입니다.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {picks.length > 0 ? picks.map((restaurant, index) => {
          const stats = groupStats[restaurant.id] || { likeCount: 0, restrictedCount: 0, restrictedReasons: [] };
          const likeWidth = (stats.likeCount / maxGroupSize) * 100;
          const restrictedWidth = (stats.restrictedCount / maxGroupSize) * 100;

          return (
            <div key={restaurant.id} className="glass" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', height: '110px' }}>
                <img src={restaurant.image} alt={restaurant.name} style={{ width: '110px', height: '110px', objectFit: 'cover' }} />
                <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{index + 1}. {restaurant.name}</h3>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.9rem' }}>★ {restaurant.rating}</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>{restaurant.description}</p>
                </div>
              </div>

              {/* Advanced Bar Graph Section */}
              <div style={{ padding: '20px', background: 'rgba(0,0,0,0.01)', borderTop: '1px solid var(--glass-border)' }}>
                
                {/* Likes Bar */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>
                      <ThumbsUp size={14} /> 선호 인원
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{stats.likeCount}명</span>
                  </div>
                  <div style={{ width: '100%', height: '10px', background: 'var(--surface)', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ width: `${likeWidth}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--accent))', borderRadius: '5px' }}></div>
                  </div>
                </div>

                {/* Restrictions Bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, color: stats.restrictedCount > 0 ? '#FF5A5A' : 'var(--text-muted)' }}>
                      <Ban size={14} /> 식단 제한 (못 먹음)
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: stats.restrictedCount > 0 ? '#FF5A5A' : 'var(--text-muted)' }}>{stats.restrictedCount}명</span>
                  </div>
                  <div style={{ width: '100%', height: '10px', background: 'var(--surface)', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ width: `${restrictedWidth}%`, height: '100%', background: '#FF5A5A', borderRadius: '5px', opacity: stats.restrictedCount > 0 ? 1 : 0.2 }}></div>
                  </div>
                  {stats.restrictedCount > 0 && (
                    <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#FF5A5A', fontWeight: 500 }}>
                      * 사유: {stats.restrictedReasons.join(', ')}
                    </div>
                  )}
                </div>

              </div>
            </div>
          );
        }) : (
          <div className="glass" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            선택된 식당이 없습니다. 다시 시도해보세요!
          </div>
        )}
      </div>

      {picks.length > 0 && (
        <button onClick={onPlanTour} className="btn-primary" style={{ width: '100%', marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(45deg, var(--primary), var(--accent))' }}>
          <MapIcon size={18} /> 이 식당들로 탐방 코스 만들기
        </button>
      )}

      <button onClick={onRestart} className="glass" style={{ width: '100%', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', borderRadius: '16px', border: '1px solid var(--glass-border)', cursor: 'pointer', background: 'white' }}>
        <RefreshCw size={18} /> 처음으로 돌아가기
      </button>
    </div>
  );
};
