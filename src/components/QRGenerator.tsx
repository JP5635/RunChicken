import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Share2, Copy } from 'lucide-react';

interface QRGeneratorProps {
  roomUrl: string;
  onStart: () => void;
}

export const QRGenerator: React.FC<QRGeneratorProps> = ({ roomUrl, onStart }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(roomUrl);
    alert('링크가 복사되었습니다!');
  };

  return (
    <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>팀원을 초대하세요!</h2>
      
      <div className="glass" style={{ padding: '40px', display: 'inline-block', marginBottom: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px' }}>
          <QRCodeSVG value={roomUrl} size={200} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '40px' }}>
        <button onClick={copyToClipboard} className="glass" style={{ flex: 1, padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
          <Copy size={18} /> 링크 복사
        </button>
        <button className="glass" style={{ flex: 1, padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
          <Share2 size={18} /> 공유하기
        </button>
      </div>

      <button onClick={onStart} className="btn-primary" style={{ width: '100%' }}>
        시작하기
      </button>
      
      <p style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        모든 팀원이 입장하면 시작 버튼을 눌러주세요.
      </p>
    </div>
  );
};
