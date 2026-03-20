export type ReportType = 'drain' | 'road' | 'basement' | 'other';
export type SeverityLevel = 'low' | 'mid' | 'high';

export interface Report {
  id: string;
  type: ReportType;
  severity: SeverityLevel;
  lat: number;
  lng: number;
  address: string;
  description: string;
  createdAt: string;
  status: 'pending' | 'reviewing' | 'resolved';
  likes: number;
}

export const TYPE_LABEL: Record<ReportType, string> = {
  drain:    '배수구 막힘',
  road:     '도로 침수',
  basement: '반지하 위험',
  other:    '기타',
};

export const SEVERITY_LABEL: Record<SeverityLevel, string> = {
  low:  '주의',
  mid:  '경고',
  high: '위험',
};

export const SEVERITY_COLOR: Record<SeverityLevel, string> = {
  low:  '#43A047',
  mid:  '#FB8C00',
  high: '#E53935',
};

export const SAMPLE_REPORTS: Report[] = [
  { id: '1', type: 'drain',    severity: 'high', lat: 37.4979, lng: 127.0276, address: '서울 강남구 역삼동 823',       description: '빗물받이가 완전히 막혀 물이 차오르고 있습니다.',     createdAt: '2026-03-20T07:12:00', status: 'reviewing', likes: 14 },
  { id: '2', type: 'road',     severity: 'mid',  lat: 37.5172, lng: 127.0473, address: '서울 강남구 삼성동 168-1',     description: '도로 중앙에 웅덩이 형성, 차량 통행 위험합니다.',     createdAt: '2026-03-20T07:45:00', status: 'pending',   likes: 8  },
  { id: '3', type: 'basement', severity: 'high', lat: 37.5665, lng: 126.9780, address: '서울 중구 을지로3가 291',      description: '반지하 세대 입구까지 물이 차고 있습니다.',           createdAt: '2026-03-20T06:55:00', status: 'reviewing', likes: 22 },
  { id: '4', type: 'drain',    severity: 'low',  lat: 37.5512, lng: 126.9882, address: '서울 용산구 이태원동 119-5',   description: '배수구에 쓰레기 쌓임, 막힘 우려됩니다.',             createdAt: '2026-03-20T08:10:00', status: 'pending',   likes: 3  },
  { id: '5', type: 'road',     severity: 'high', lat: 37.5142, lng: 127.1062, address: '서울 송파구 잠실동 40-1',      description: '지하차도 진입 금지 수준의 침수입니다.',               createdAt: '2026-03-20T07:30:00', status: 'resolved',  likes: 31 },
  { id: '6', type: 'other',    severity: 'mid',  lat: 37.5800, lng: 126.9770, address: '서울 종로구 혜화동 52',        description: '골목 전체에 물이 흘러내려 통행 불편합니다.',         createdAt: '2026-03-20T08:20:00', status: 'pending',   likes: 6  },
  { id: '7', type: 'drain',    severity: 'mid',  lat: 37.5326, lng: 126.9910, address: '서울 마포구 합정동 423',       description: '집중호우 시 상습 침수 구역, 빗물받이 점검 필요.',   createdAt: '2026-03-20T06:40:00', status: 'reviewing', likes: 11 },
  { id: '8', type: 'basement', severity: 'mid',  lat: 37.4838, lng: 126.9022, address: '서울 금천구 시흥동 993',       description: '반지하 창문 틈으로 빗물 유입 중입니다.',             createdAt: '2026-03-20T07:55:00', status: 'pending',   likes: 9  },
];

export const STATS = {
  total:    SAMPLE_REPORTS.length,
  high:     SAMPLE_REPORTS.filter(r => r.severity === 'high').length,
  resolved: SAMPLE_REPORTS.filter(r => r.status === 'resolved').length,
  today:    SAMPLE_REPORTS.length,
};
