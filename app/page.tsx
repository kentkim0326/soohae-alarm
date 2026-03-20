'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { AlertTriangle, Plus, BarChart2, List, X } from 'lucide-react';
import {
  SAMPLE_REPORTS, Report, ReportType, SeverityLevel,
  TYPE_LABEL, SEVERITY_LABEL, SEVERITY_COLOR
} from './data';
import ReportModal from './components/ReportModal';
import DetailPanel from './components/DetailPanel';

const ReportMap = dynamic(() => import('./components/ReportMap'), { ssr: false });

const DROPS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  height: `${40 + Math.random() * 80}px`,
  delay: `${Math.random() * 4}s`,
  dur: `${1.2 + Math.random() * 2}s`,
  opacity: 0.3 + Math.random() * 0.4,
}));

export default function Home() {
  const [reports, setReports]     = useState<Report[]>(SAMPLE_REPORTS);
  const [selected, setSelected]   = useState<Report | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showList, setShowList]   = useState(false);
  const [filter, setFilter]       = useState<SeverityLevel | 'all'>('all');
  const [mounted, setMounted]     = useState(false);

  useEffect(() => { setMounted(true); }, []);

  function handleNewReport(data: { type: ReportType; severity: SeverityLevel; description: string }) {
    const newR: Report = {
      id: String(Date.now()),
      type: data.type,
      severity: data.severity,
      lat: 37.532 + (Math.random() - 0.5) * 0.08,
      lng: 127.024 + (Math.random() - 0.5) * 0.12,
      address: '서울시 (GPS 위치)',
      description: data.description,
      createdAt: new Date().toISOString(),
      status: 'pending',
      likes: 0,
    };
    setReports(prev => [newR, ...prev]);
    setShowModal(false);
  }

  const filtered = filter === 'all' ? reports : reports.filter(r => r.severity === filter);

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {mounted && DROPS.map(d => (
        <div key={d.id} className="drop"
          style={{ left: d.left, height: d.height, animationDelay: d.delay, animationDuration: d.dur, opacity: d.opacity }} />
      ))}

      {/* 헤더 */}
      <header style={{ position: 'relative', zIndex: 100,
        background: 'linear-gradient(135deg, #0A2463 0%, #1E5FA6 100%)',
        padding: '0 16px', boxShadow: '0 2px 16px rgba(10,36,99,0.25)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 26 }}>🌧️</span>
            <div>
              <div style={{ color: '#fff', fontWeight: 900, fontSize: 18, letterSpacing: -0.5, lineHeight: 1 }}>수해알리미</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10 }}>시민이 만드는 실시간 수해 위험 지도</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ textAlign: 'center', padding: '4px 12px', background: 'rgba(255,255,255,0.12)', borderRadius: 8 }}>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 16, lineHeight: 1 }}>{reports.length}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 9 }}>오늘 신고</div>
            </div>
            <div style={{ textAlign: 'center', padding: '4px 12px', background: 'rgba(229,57,53,0.25)', borderRadius: 8, border: '1px solid rgba(229,57,53,0.4)' }}>
              <div style={{ color: '#FF6B6B', fontWeight: 800, fontSize: 16, lineHeight: 1 }}>{reports.filter(r => r.severity === 'high').length}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 9 }}>위험</div>
            </div>
          </div>
        </div>
      </header>

      {/* 필터 */}
      <div style={{ position: 'relative', zIndex: 100, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #E0EAF5', padding: '8px 16px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, overflowX: 'auto' }}>
          {(['all', 'high', 'mid', 'low'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              flexShrink: 0, padding: '5px 14px', borderRadius: 99,
              border: `1.5px solid ${filter === f ? (f === 'all' ? '#1E5FA6' : SEVERITY_COLOR[f as SeverityLevel]) : '#E0EAF5'}`,
              background: filter === f ? (f === 'all' ? '#EBF4FF' : `${SEVERITY_COLOR[f as SeverityLevel]}20`) : '#fff',
              color: filter === f ? (f === 'all' ? '#1E5FA6' : SEVERITY_COLOR[f as SeverityLevel]) : '#8A9BB0',
              fontWeight: filter === f ? 700 : 500, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              {f === 'all' ? '전체' : SEVERITY_LABEL[f as SeverityLevel]}
            </button>
          ))}
          <button onClick={() => setShowList(v => !v)} style={{
            flexShrink: 0, marginLeft: 'auto', padding: '5px 12px', borderRadius: 99,
            border: `1.5px solid ${showList ? '#1E5FA6' : '#E0EAF5'}`,
            background: showList ? '#EBF4FF' : '#fff',
            color: showList ? '#1E5FA6' : '#8A9BB0',
            fontWeight: 600, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <List size={13} /> 목록
          </button>
        </div>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
          <div style={{ position: 'absolute', inset: 8, zIndex: 10 }}>
            {mounted && <ReportMap reports={filtered} onSelect={r => { setSelected(r); setShowList(false); }} />}
          </div>
          {selected && !showList && (
            <div style={{ position: 'absolute', inset: 8, zIndex: 800, pointerEvents: 'none' }}>
              <div style={{ pointerEvents: 'all' }}>
                <DetailPanel report={selected} onClose={() => setSelected(null)} />
              </div>
            </div>
          )}
        </div>

        {showList && (
          <div style={{ width: 320, background: '#fff', borderLeft: '1px solid #E0EAF5', display: 'flex', flexDirection: 'column', zIndex: 200 }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #E0EAF5', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#0A2463', display: 'flex', alignItems: 'center', gap: 6 }}>
                <BarChart2 size={14} /> 신고 목록 ({filtered.length})
              </div>
              <button onClick={() => setShowList(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                <X size={16} color="#8A9BB0" />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 10 }}>
              {filtered.map((r, i) => (
                <div key={r.id} onClick={() => { setSelected(r); setShowList(false); }}
                  className="slide-up"
                  style={{
                    animationDelay: `${i * 0.05}s`,
                    padding: '10px 12px', borderRadius: 10, marginBottom: 6,
                    border: `1.5px solid ${selected?.id === r.id ? '#1E5FA6' : '#E8F0FA'}`,
                    background: selected?.id === r.id ? '#EBF4FF' : '#fff',
                    cursor: 'pointer',
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span style={{ background: SEVERITY_COLOR[r.severity], color: '#fff', borderRadius: 5, padding: '1px 7px', fontSize: 10, fontWeight: 700 }}>{SEVERITY_LABEL[r.severity]}</span>
                    <span style={{ fontSize: 11, color: '#8A9BB0', fontWeight: 600 }}>{TYPE_LABEL[r.type]}</span>
                  </div>
                  <p style={{ fontSize: 12, color: '#0D1B2A', fontWeight: 500, marginBottom: 3, lineHeight: 1.4 }}>{r.description}</p>
                  <p style={{ fontSize: 10, color: '#8A9BB0' }}>{r.address}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAB */}
      <button onClick={() => setShowModal(true)}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 300,
          width: 58, height: 58, borderRadius: '50%',
          background: 'linear-gradient(135deg, #E53935, #c62828)',
          border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(229,57,53,0.5)',
        }}
        title="침수 위험 신고"
      >
        <Plus size={26} color="#fff" strokeWidth={2.5} />
      </button>

      {/* 긴급 알림 */}
      <div style={{
        position: 'fixed', top: 68, left: '50%', transform: 'translateX(-50%)',
        zIndex: 500, background: '#E53935', color: '#fff',
        padding: '7px 16px', borderRadius: 99, fontSize: 12, fontWeight: 700,
        display: 'flex', alignItems: 'center', gap: 6,
        boxShadow: '0 4px 16px rgba(229,57,53,0.4)', whiteSpace: 'nowrap', pointerEvents: 'none',
      }}>
        <AlertTriangle size={13} />
        집중호우 예비특보 발효 중 · 강남·서초·송파 주의
      </div>

      {showModal && <ReportModal onClose={() => setShowModal(false)} onSubmit={handleNewReport} />}
    </div>
  );
}
