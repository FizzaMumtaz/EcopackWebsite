import { ImageResponse } from 'next/og';
import { SITE } from '@/content/site';

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Default social share image in the EcoPack brand colours. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a1c14 0%, #005f2a 55%, #00883a 100%)',
          color: 'white',
        }}
      >
        <div style={{ width: 120, height: 12, background: '#c4d81c', borderRadius: 6, marginBottom: 40 }} />
        <div style={{ fontSize: 96, fontWeight: 700 }}>{SITE.legalName}</div>
        <div style={{ fontSize: 40, marginTop: 20, opacity: 0.9 }}>{SITE.tagline}</div>
      </div>
    ),
    size,
  );
}
