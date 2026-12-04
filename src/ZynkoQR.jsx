import { forwardRef, useMemo } from 'react'
import QRCode from 'qrcode'

// Custom-rendered QR: rounded modules, rounded finder eyes, centered "Z" emblem.
// Uses error-correction level H so the emblem never breaks scanning.
const ZynkoQR = forwardRef(function ZynkoQR({ value, color = '#233D2C', bg = '#FFFFFF', accent = '#335DA8', className = '', label }, ref) {
  const { size, cells } = useMemo(() => {
    const qr = QRCode.create(value || ' ', { errorCorrectionLevel: 'H' })
    return { size: qr.modules.size, cells: qr.modules }
  }, [value])

  const quiet = 3
  const total = size + quiet * 2
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7)
  const logoSpan = Math.round(size * 0.22) | 1
  const lo = Math.floor((size - logoSpan) / 2)
  const inLogo = (r, c) => r >= lo - 1 && r <= lo + logoSpan && c >= lo - 1 && c <= lo + logoSpan

  const dots = []
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!cells.get(r, c) || isFinder(r, c) || inLogo(r, c)) continue
      dots.push(<rect key={`${r}-${c}`} x={c + quiet + 0.08} y={r + quiet + 0.08} width={0.84} height={0.84} rx={0.42} />)
    }
  }
  const eye = (r, c) => (
    <g key={`e${r}${c}`} transform={`translate(${c + quiet} ${r + quiet})`}>
      <path fillRule="evenodd" fill={color}
        d="M2 0h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm.4 1a1.4 1.4 0 0 0-1.4 1.4v2.2A1.4 1.4 0 0 0 2.4 6h2.2A1.4 1.4 0 0 0 6 4.6V2.4A1.4 1.4 0 0 0 4.6 1Z" />
      <rect x={2} y={2} width={3} height={3} rx={0.9} fill={accent} />
    </g>
  )
  const cx = total / 2
  const em = logoSpan + 0.6

  return (
    <svg ref={ref} viewBox={`0 0 ${total} ${total}`} xmlns="http://www.w3.org/2000/svg"
      className={className} role="img" aria-label={label} shapeRendering="geometricPrecision">
      <rect width={total} height={total} fill={bg} rx={2} />
      <g fill={color}>{dots}</g>
      {eye(0, 0)}{eye(0, size - 7)}{eye(size - 7, 0)}
      <g transform={`translate(${cx - em / 2} ${cx - em / 2})`}>
        <rect width={em} height={em} rx={em * 0.28} fill={accent} />
        <rect x={0.35} y={0.35} width={em - 0.7} height={em - 0.7} rx={em * 0.24} fill="none" stroke="#D4E137" strokeWidth={0.22} />
        <text x={em / 2} y={em / 2} dy="0.36em" textAnchor="middle" fontFamily="'Lilita One', Arial Black, sans-serif"
          fontSize={em * 0.68} fill="#FFFFFF">Z</text>
      </g>
    </svg>
  )
})

export default ZynkoQR

export async function downloadSvgAsPng(svgEl, filename, px = 1200) {
  const xml = new XMLSerializer().serializeToString(svgEl)
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url })
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = px
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0, px, px)
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = filename
    a.click()
  } finally {
    URL.revokeObjectURL(url)
  }
}
