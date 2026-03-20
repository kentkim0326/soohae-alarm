'use client';

import { useState } from 'react';
import { X, MapPin, Camera, AlertTriangle } from 'lucide-react';
import { ReportType, SeverityLevel, TYPE_LABEL, SEVERITY_LABEL, SEVERITY_COLOR } from '../data';

interface Props {
  onClose: () => void;
  onSubmit: (data: { type: ReportType; severity: SeverityLevel; description: string }) => void;
}

export default function ReportModal({ onClose, onSubmit }: Props) {
  const [type, setType]         = useState<ReportType>('drain');
  const [severity, setSeverity] = useState<SeverityLevel>('mid');
  const [desc, setDesc]         = useState('');
  const [step, setStep]         = useState<'form' | 'done'>('form');

  const typeIcons: Record<ReportType, string> = {
    drain: '🌀', road: '🚗', basement: '🏠', other: '⚠️',
  };

  function handleSubmit() {
    if (!desc.trim()) return;
    onSubmit({ type, severity, description: desc });
    setStep('done');
  }

  if (step === 'done') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(10,36,99,0.45)', backdropFilter: 'blur(6px)' }}>
        <div className="card p-8 max-w-sm w-full text-center slide-up">
          <div style={{ fontSize: 56 }} className="mb-4">✅</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--blue-deep)', marginBottom: 8 }}>신고 접수 완료!</h2>
          <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
            소중한 제보 감사합니다.<br />
            담당 구청으로 전달되었습니다.
          </p>
          <button
            onClick={onClose}
            style={{ background: 'var(--blue-mid)', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 32px', fontWeight: 700, fontSize: 15, cursor: 'pointer', width: '100%' }}
          >
            확인
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(10,36,99,0.45)', backdropFilter: 'blur(6px)' }}>
      <div className="card w-full max-w-md slide-up" style={{ overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, var(--blue-deep), var(--blue-mid))', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>수해알리미</div>
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 800 }}>침수 위험 신고하기</h2>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 8, padding: 8, cursor: 'pointer', color: '#fff', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: 24 }}>
          {/* 위치 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F0F6FF', borderRadius: 10, padding: '10px 14px', marginBottom: 20 }}>
            <MapPin size={16} color="var(--blue-mid)" />
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>현재 위치 자동 인식 중…</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--blue-mid)', fontWeight: 700 }}>GPS 사용</span>
          </div>

          {/* 신고 유형 */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-deep)', display: 'block', marginBottom: 10 }}>신고 유형</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {(Object.keys(TYPE_LABEL) as ReportType[]).map(t => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  style={{
                    border: `2px solid ${type === t ? 'var(--blue-mid)' : '#E0EAF5'}`,
                    borderRadius: 10,
                    padding: '10px 8px',
                    background: type === t ? '#EBF4FF' : '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: type === t ? 700 : 400,
                    fontSize: 13,
                    color: type === t ? 'var(--blue-deep)' : 'var(--muted)',
                    transition: 'all 0.15s',
                  }}
                >
                  <span style={{ fontSize: 18 }}>{typeIcons[t]}</span>
                  {TYPE_LABEL[t]}
                </button>
              ))}
            </div>
          </div>

          {/* 심각도 */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-deep)', display: 'block', marginBottom: 10 }}>
              <AlertTriangle size={13} style={{ display: 'inline', marginRight: 4 }} />
              심각도
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['low', 'mid', 'high'] as SeverityLevel[]).map(s => (
                <button
                  key={s}
                  onClick={() => setSeverity(s)}
                  style={{
                    flex: 1,
                    padding: '9px 4px',
                    borderRadius: 8,
                    border: `2px solid ${severity === s ? SEVERITY_COLOR[s] : '#E0EAF5'}`,
                    background: severity === s ? SEVERITY_COLOR[s] : '#fff',
                    color: severity === s ? '#fff' : 'var(--muted)',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {SEVERITY_LABEL[s]}
                </button>
              ))}
            </div>
          </div>

          {/* 설명 */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue-deep)', display: 'block', marginBottom: 8 }}>상황 설명</label>
            <textarea
              value={desc}
              onChange={e => setDesc(e.target.value)}
              placeholder="현재 상황을 간략히 설명해주세요 (예: 배수구가 막혀 물이 넘치고 있습니다)"
              rows={3}
              style={{
                width: '100%', border: '2px solid #E0EAF5', borderRadius: 10,
                padding: '10px 12px', fontSize: 14, resize: 'none', fontFamily: 'inherit',
                outline: 'none', color: 'var(--text)',
              }}
            />
          </div>

          {/* 사진 첨부 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F8FBFF', border: '2px dashed #C8DCEF', borderRadius: 10, padding: '12px 16px', marginBottom: 20, cursor: 'pointer' }}>
            <Camera size={18} color="var(--blue-sky)" />
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>사진 첨부 (선택사항)</span>
          </div>

          {/* 제출 */}
          <button
            onClick={handleSubmit}
            disabled={!desc.trim()}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 12,
              border: 'none',
              background: desc.trim() ? 'linear-gradient(135deg, var(--blue-deep), var(--blue-mid))' : '#C8DCEF',
              color: '#fff',
              fontWeight: 800,
              fontSize: 15,
              cursor: desc.trim() ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
            }}
          >
            🚨 신고 접수하기
          </button>
        </div>
      </div>
    </div>
  );
}
