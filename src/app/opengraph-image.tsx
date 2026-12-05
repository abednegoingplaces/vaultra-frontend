import { ImageResponse } from 'next/og'

export const alt = 'Vaultra: private file storage'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Share card shown when a Vaultra link is posted (WhatsApp, X, LinkedIn).
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#f5f3ef',
          color: '#1d1c1a',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: '#2d5a4c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                border: '5px solid #f5f3ef',
              }}
            />
          </div>
          <div style={{ fontSize: 40, fontWeight: 600 }}>Vaultra</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.1 }}>
            A private place to keep your files.
          </div>
          <div style={{ fontSize: 30, color: '#6b6760' }}>
            Upload photos, videos and documents. Sorted for you, downloadable anywhere.
          </div>
        </div>
        <div style={{ display: 'flex', height: 8, background: '#2d5a4c', width: 160 }} />
      </div>
    ),
    size,
  )
}
