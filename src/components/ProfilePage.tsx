import React from 'react';
import type { UserProfile } from '../types';
import { User, Activity, ShieldAlert, ChevronLeft, Heart } from 'lucide-react';

interface ProfilePageProps {
  profile: UserProfile;
  onBack: () => void;
  onUpdateRestrictions: (restrictions: string[]) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, onBack, onUpdateRestrictions }) => {
  const commonRestrictions = ['비건', '논글루텐', '할랄', '견과류 알러지', '유당불내증'];
  
  const toggleRestriction = (res: string) => {
    if (profile.restrictions.includes(res)) {
      onUpdateRestrictions(profile.restrictions.filter(r => r !== res));
    } else {
      onUpdateRestrictions([...profile.restrictions, res]);
    }
  };

  // Find most liked category
  const topCategory = Object.entries(profile.stats.categoryDistribution)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || '없음';

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', width: '100%', margin: '0 auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '24px' }}>
        <ChevronLeft size={20} /> 돌아가기
      </button>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary), var(--accent))', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(255, 90, 90, 0.2)' }}>
          <User size={48} color="white" />
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>{profile.nickname}의 푸드 리포트</h1>
        <p style={{ color: 'var(--text-muted)' }}>당신의 식습관을 분석한 결과입니다.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <div className="glass" style={{ padding: '24px', textAlign: 'center' }}>
          <Heart size={24} color="var(--primary)" style={{ marginBottom: '8px' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{profile.stats.likes}회</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>누적 좋아요</div>
        </div>
        <div className="glass" style={{ padding: '24px', textAlign: 'center' }}>
          <Activity size={24} color="var(--accent)" style={{ marginBottom: '8px' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{topCategory}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>가장 사랑한 장르</div>
        </div>
      </div>

      <div className="glass" style={{ padding: '32px', marginBottom: '32px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <ShieldAlert size={20} color="var(--primary)" /> 식단 제한 및 알러지 설정
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {commonRestrictions.map(res => (
            <button
              key={res}
              onClick={() => toggleRestriction(res)}
              style={{
                padding: '10px 18px',
                borderRadius: '24px',
                border: '1px solid',
                borderColor: profile.restrictions.includes(res) ? 'var(--primary)' : 'var(--glass-border)',
                background: profile.restrictions.includes(res) ? 'rgba(255, 75, 75, 0.1)' : 'var(--surface)',
                color: profile.restrictions.includes(res) ? 'var(--primary)' : 'var(--text)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontWeight: 500
              }}
            >
              {res}
            </button>
          ))}
        </div>
        <p style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          * 설정된 정보는 방장이 식당을 고를 때 중요한 참고 지표로 활용됩니다.
        </p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          "당신은 {topCategory}를 사랑하는 미식가이시군요!"
        </p>
      </div>
    </div>
  );
};
