import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "수해알리미 — 시민이 만드는 실시간 수해 위험 지도",
  description: "집중호우 시 침수 위험 구역을 시민이 직접 신고·공유하는 서울시 수해 예방 플랫폼",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
