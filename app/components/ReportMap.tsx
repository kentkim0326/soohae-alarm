'use client';

import { useEffect, useRef } from 'react';
import { Report, SEVERITY_COLOR, TYPE_LABEL } from '../data';

interface Props {
  reports: Report[];
  onSelect: (r: Report) => void;
}

export default function ReportMap({ reports, onSelect }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (mapInstanceRef.current) return;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const L = require('leaflet');

    const map = L.map(mapRef.current, {
      center: [37.532, 127.024],
      zoom: 12,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    reports.forEach((r) => {
      const color = SEVERITY_COLOR[r.severity];
      const icon = L.divIcon({
        className: '',
        html: `
          <div style="
            width:28px;height:28px;border-radius:50%;
            background:${color};border:3px solid #fff;
            box-shadow:0 2px 8px rgba(0,0,0,0.3);
            display:flex;align-items:center;justify-content:center;
            cursor:pointer;position:relative;
          ">
            <span style="font-size:13px;">
              ${r.type === 'drain' ? '🌀' : r.type === 'road' ? '🚗' : r.type === 'basement' ? '🏠' : '⚠️'}
            </span>
            <div style="
              position:absolute;inset:-5px;border-radius:50%;
              border:2px solid ${color};
              animation:ping 1.6s ease-out infinite;
              opacity:0.6;
            "></div>
          </div>
          <style>
            @keyframes ping {
              0%{transform:scale(0.9);opacity:0.6}
              100%{transform:scale(2);opacity:0}
            }
          </style>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([r.lat, r.lng], { icon });
      marker.addTo(map);
      marker.on('click', () => onSelect(r));
      marker.bindTooltip(`
        <strong>${TYPE_LABEL[r.type]}</strong><br/>
        <span style="font-size:11px;color:#555;">${r.address}</span>
      `, { direction: 'top', offset: [0, -14] });
    });

    mapInstanceRef.current = map;
  }, [reports, onSelect]);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
