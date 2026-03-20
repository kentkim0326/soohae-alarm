'use client';

import { X, ThumbsUp, MapPin, Clock, CheckCircle, Loader, AlertCircle } from 'lucide-react';
import { Report, TYPE_LABEL, SEVERITY_LABEL, SEVERITY_COLOR } from '../data';

interface Props {
  report: Report;
  onClose: () => void;
}

const STATUS_INFO = {
  pending:   { label: '접수 대기', icon: <AlertCircle size={13} />, color: '#FB8C00' },
  reviewing: { label: '검토 중',   icon: <Loader size={13} />,      color: '#3D9BE9' },
  resolved:  { label: '처리 완료', icon: <CheckCircle size={13} />, color: '#43A047' },
};

export default function DetailPanel({ report, onClose }: Props) {
  const sc = SEVERITY_COLOR[report.severity];
  const st = STATUS_INFO[report.status];
  const date = new Date(report.createdAt);
  const timeStr = `${date.getMonth()+1}/${date.getDate()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;

  return (
    <div
      className="card slide-up"
      style={{ position: 'absolute', bottom: 16, left: 16, right: 16, zIndex: 800, padding: 0, overflow: 'hidden', maxWidth: 400 }}
    >
      {/* 심각도 바 */}
      <div style={{ height: 5, background: sc }} />

      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span style={{ background: sc, color: '#fff', borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>
                {SEVERITY_LABEL[report.severity]}
              </span>
              <span style={{ background: '#F0F6FF', color: 'var(--blue-mid)', borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>
                {TYPE_LABEL[report.type]}
              </span>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--blue-deep)' }}>{report.description}</p>
          </div>
          <button onClick={onClose} style={{ background: '#F0F6FF', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', marginLeft: 8 }}>
            <X size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
          <MapPin size={13} color="var(--muted)" />
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>{report.address}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={12} color="var(--muted)" />
              <span style={{ fontSize: 11, color: 'var(--muted)' }}>{timeStr}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: st.color }}>
              {st.icon}
              <span style={{ fontSize: 11, fontWeight: 700 }}>{st.label}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--blue-mid)', fontWeight: 700, fontSize: 13 }}>
            <ThumbsUp size={13} />
            <span>{report.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
