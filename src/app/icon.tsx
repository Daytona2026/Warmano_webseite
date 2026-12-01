import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

// Wortmarken-Initial in den Farben aus DESIGN.md (carbon / on-dark)
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#171A20',
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 500,
        borderRadius: 4,
      }}
    >
      W
    </div>,
    { ...size },
  )
}
