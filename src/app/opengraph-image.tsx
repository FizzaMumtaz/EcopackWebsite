import { ImageResponse } from 'next/og';
import { SITE } from '@/content/site';

export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Default social share image. Replace with a branded design once the logo is available. */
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
          background: 'linear-gradient(135deg, #136a45 0%, #23a566 100%)',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>{SITE.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, opacity: 0.9 }}>{SITE.tagline}</div>
      </div>
    ),
    size,
  );
}
