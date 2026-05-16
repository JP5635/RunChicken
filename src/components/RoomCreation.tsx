import React, { useState, useEffect } from 'react';
import type { RoomSettings } from '../types';
import { MapPin, Utensils, Users, ShieldAlert, Settings } from 'lucide-react';

interface RoomCreationProps {
  onCreate: (settings: RoomSettings) => void;
  restrictions: string[];
  initialSettings?: RoomSettings | null;
}

export const RoomCreation: React.FC<RoomCreationProps> = ({ onCreate, restrictions, initialSettings }) => {
  const [settings, setSettings] = useState<RoomSettings>(initialSettings || {
    name: '오늘의 점심',
    radius: 1000,
    category: '전체'
  });

  useEffect(() => {
    onCreate(settings);
  }, [settings]);

  return (
    <div className="animate-fade-in" style={{ width: '100%', margin: '0 auto' }}>
      
      {/* Restrictions Indicator */}
      <div className="glass" style={{ padding: '12px 20px', marginBottom: '20px', border: '1px solid rgba(255, 90, 90, 0.2)', background: 'rgba(255, 255, 255, 0.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>
          <ShieldAlert size={14} /> 팀 내 식단 유의사항
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {restrictions.length > 0 ? restrictions.map(res => (
            <span key={res} style={{ padding: '3px 8px', background: 'var(--primary)', color: 'white', borderRadius: '10px', fontSize: '0.7rem' }}>
              {res}
            </span>
          )) : (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>특별한 식단 제한 없음</span>
          )}
        </div>
      </div>

      {/* Settings Form */}
      <div className="glass" style={{ padding: '24px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', marginBottom: '20px', fontWeight: 700 }}>
          <Settings size={18} /> 검색 설정
        </h3>
        
        <div className="input-group" style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.8rem' }}><Users size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 방 이름</label>
          <input 
            type="text" 
            className="input-field" 
            style={{ padding: '10px 14px', fontSize: '0.9rem' }}
            value={settings.name}
            onChange={e => setSettings({ ...settings, name: e.target.value })}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label style={{ fontSize: '0.8rem' }}><MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 범위 ({settings.radius}m)</label>
            <input 
              type="range" 
              min="500" 
              max="5000" 
              step="500"
              style={{ width: '100%', accentColor: 'var(--primary)' }}
              value={settings.radius}
              onChange={e => setSettings({ ...settings, radius: parseInt(e.target.value) })}
            />
          </div>

          <div className="input-group">
            <label style={{ fontSize: '0.8rem' }}><Utensils size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 카테고리</label>
            <select 
              className="input-field"
              style={{ padding: '8px 12px', fontSize: '0.9rem' }}
              value={settings.category}
              onChange={e => setSettings({ ...settings, category: e.target.value })}
            >
              <option>전체</option>
              <option>한식</option>
              <option>일식</option>
              <option>중식</option>
              <option>양식</option>
              <option>분식</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
