import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #060b16 0%, #0f172a 60%, #1e1b4b 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '20px',
            color: '#38bdf8',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <span>Katta Teja Reddy · Portfolio</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '64px', fontWeight: 700, lineHeight: 1.1 }}>
            Software &amp; Systems Builder
          </div>
          <div style={{ fontSize: '28px', color: '#cbd5e1', maxWidth: '920px' }}>
            Explore 6 interconnected departments and 18 projects across AI
            automation, web platforms, SaaS digital twins, cybersecurity, and
            interactive 3D.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            fontSize: '18px',
            color: '#94a3b8',
          }}
        >
          <span>Automation Lab</span>
          <span>·</span>
          <span>Website Studio</span>
          <span>·</span>
          <span>SaaS Campus</span>
          <span>·</span>
          <span>Cyber Defense</span>
          <span>·</span>
          <span>Apps Workshop</span>
          <span>·</span>
          <span>Games Studio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
