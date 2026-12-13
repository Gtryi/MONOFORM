import { useId, useMemo } from 'react'
import { colorById, fabricById, fitById } from '../data/catalog.js'

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  }
}

function mix(hex, target, amount) {
  const c = hexToRgb(hex)
  const t = hexToRgb(target)
  const ch = (a, b) => Math.round(a + (b - a) * amount)
  return `rgb(${ch(c.r, t.r)}, ${ch(c.g, t.g)}, ${ch(c.b, t.b)})`
}

export function shade(hex, amount) {
  return amount < 0 ? mix(hex, '#000000', -amount) : mix(hex, '#ffffff', amount)
}

const BODY = {
  top: 'M 166 122 C 178 152 242 152 254 122 C 280 125 296 132 304 146 L 296 452 Q 210 462 124 452 L 116 146 C 124 132 140 125 166 122 Z',
  tee: 'M 168 128 C 182 158 238 158 252 128 C 276 131 292 138 298 152 L 290 448 Q 210 458 130 448 L 122 152 C 128 138 144 131 168 128 Z',
}

const SLEEVE = {
  long: 'M 122 128 C 110 140 104 160 100 180 L 66 330 Q 62 352 80 358 L 126 374 Q 144 378 146 362 L 152 220 Q 152 175 158 150 Z',
  short: 'M 128 126 C 114 134 106 150 102 168 L 84 232 Q 80 248 96 252 L 136 264 Q 152 268 154 252 L 158 180 Q 158 150 162 142 Z',
  teeLong: 'M 128 126 C 114 138 106 156 102 176 L 80 318 Q 76 338 94 342 L 134 356 Q 152 360 154 344 L 158 190 Q 158 160 162 148 Z',
}

const HOOD = {
  standard: 'M 152 132 C 150 96 162 62 210 56 C 258 62 270 96 268 132 C 250 152 170 152 152 132 Z',
  double: 'M 140 136 C 136 88 154 42 210 30 C 266 42 284 88 280 136 C 258 158 162 158 140 136 Z',
}

export default function GarmentPreview({ config, view = 'front', className = '' }) {
  const uid = useId().replace(/[:]/g, '')
  const cid = `c-${uid}`

  const color = colorById(config.color)
  const fabric = fabricById(config.fabric)
  const fit = fitById(config.fit)
  const base = color.hex
  const dark = shade(base, -0.16)
  const darker = shade(base, -0.28)
  const light = shade(base, 0.16)

  const isTee = config.model === 'tee'
  const hasHood = config.model === 'hoodie' || config.model === 'zip'
  const hasZip = config.model === 'zip'
  const isCrew = config.model === 'sweatshirt'
  const front = view === 'front'

  const bodyPath = isTee ? BODY.tee : BODY.top
  const sleevePath = isTee
    ? config.details.sleeve === 'long' ? SLEEVE.teeLong : SLEEVE.short
    : SLEEVE.long
  const hoodPath = config.details.hood === 'double' ? HOOD.double : HOOD.standard
  const details = config.details

  const embroidery = useMemo(() => {
    const e = config.embroidery
    if (!e?.enabled || !e.text?.trim()) return null
    const font = e.zone === 'cuff' ? 'grotesk' : e.font
    const family = font === 'serif'
      ? 'Georgia, "Times New Roman", serif'
      : '"Inter", Helvetica, Arial, sans-serif'
    const ink = color.ink
    const text = e.text.toUpperCase().slice(0, 12)
    if (e.zone === 'chest' && front) {
      return { x: 264, y: 262, anchor: 'end', rotate: 0, size: 14, text, family, ink, spacing: 2 }
    }
    if (e.zone === 'cuff' && front) {
      return { x: 88, y: 344, anchor: 'middle', rotate: -13, size: 8.5, text, family, ink, spacing: 1.2 }
    }
    if (e.zone === 'hood' && front && hasHood) {
      return { x: 210, y: 104, anchor: 'middle', rotate: 0, size: 9, text, family, ink, spacing: 2.4 }
    }
    if (e.zone === 'chest' && !front) {
      return { x: 210, y: 236, anchor: 'middle', rotate: 0, size: 12, text, family, ink, spacing: 2 }
    }
    return null
  }, [config.embroidery, front, color.ink, hasHood])

  const neckStroke = isTee
    ? config.details.neckline === 'wide' ? 17 : 11
    : isCrew
      ? config.details.neckline === 'wide' ? 15 : 10
      : 9

  const drawstringColor = details.drawstrings === 'contrast'
    ? (color.ink === '#f3f1ed' ? '#F5F2EA' : '#222222')
    : darker

  return (
    <svg
      viewBox="0 0 420 560"
      className={className}
      role="img"
      aria-label={`${config.model} — вид ${front ? 'спереди' : 'сзади'}`}
      style={{ overflow: 'visible' }}
    >
      <defs>
        {/* Клип задан в системе координат группы, где уже применён масштаб посадки. */}
        <clipPath id={`${cid}-clip`}>
          {hasHood && <path d={hoodPath} />}
          <path d={bodyPath} />
          <path d={sleevePath} />
          <path d={sleevePath} transform="translate(420 0) scale(-1 1)" />
        </clipPath>

        <filter id={`${cid}-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>

        <radialGradient id={`${cid}-shade`} cx="34%" cy="18%" r="82%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="42%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="78%" stopColor="#000000" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </radialGradient>

        <linearGradient id={`${cid}-fold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
        </linearGradient>

        <pattern id={`${cid}-knit`} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M 0 5 L 5 0" stroke="#000000" strokeOpacity="0.055" strokeWidth="1" />
          <path d="M 0 0 L 5 5" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="0.8" />
        </pattern>

        <pattern id={`${cid}-fleece`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" fill="#ffffff" fillOpacity="0.16" />
          <circle cx="3" cy="3" r="0.7" fill="#000000" fillOpacity="0.14" />
        </pattern>

        <linearGradient id={`${cid}-sleeve`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* тень */}
      <ellipse cx="210" cy="500" rx={100 * fit.scale.x} ry="9" fill="#000000" opacity="0.05" />
      <ellipse cx="210" cy="500" rx={64 * fit.scale.x} ry="5" fill="#000000" opacity="0.07" />

      <g transform={`translate(210 0) scale(${fit.scale.x} ${fit.scale.y}) translate(-210 0)`}>
        {/* капюшон позади корпуса */}
        {hasHood && (
          <g transform="translate(210 30) scale(1 1) translate(-210 -30)">
            <path d={hoodPath} fill={base} stroke={darker} strokeOpacity="0.18" strokeWidth="1.3" />
            <path d={hoodPath} fill={`url(#${cid}-sleeve)`} />
            {front && (
              <g>
                <ellipse
                  cx="210"
                  cy={config.details.hood === 'double' ? 138 : 136}
                  rx={config.details.hood === 'double' ? 46 : 38}
                  ry={config.details.hood === 'double' ? 24 : 19}
                  fill={shade(base, -0.45)}
                  opacity="0.42"
                />
                <ellipse
                  cx="210"
                  cy={config.details.hood === 'double' ? 138 : 136}
                  rx={config.details.hood === 'double' ? 46 : 38}
                  ry={config.details.hood === 'double' ? 24 : 19}
                  fill="none"
                  stroke={darker}
                  strokeOpacity="0.35"
                  strokeWidth="1.4"
                />
              </g>
            )}
            {!front && (
              <path
                d="M 178 62 Q 210 78 242 62"
                fill="none"
                stroke={darker}
                strokeOpacity="0.5"
                strokeWidth="1.6"
              />
            )}
          </g>
        )}

        {/* корпус */}
        <path d={bodyPath} fill={base} />

        {/* рукава поверх корпуса: читается линия плеча */}
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(420 0) scale(-1 1)' : undefined}>
            <path d={sleevePath} fill={base} stroke={darker} strokeOpacity="0.3" strokeWidth="1.3" />
            <path d={sleevePath} fill={`url(#${cid}-sleeve)`} />
          </g>
        ))}

        {/* текстура ткани + светотень */}
        <g clipPath={`url(#${cid}-clip)`}>
          <rect width="420" height="560" fill={`url(#${cid}-knit)`} />
          {fabric.texture > 0.3 && <rect width="420" height="560" fill={`url(#${cid}-fleece)`} />}
          <rect width="420" height="560" fill={`url(#${cid}-shade)`} />
          <rect y="320" width="420" height="240" fill={`url(#${cid}-fold)`} />
        </g>

        {/* блики по ткани */}
        <g clipPath={`url(#${cid}-clip)`} fill="none" stroke={light} strokeOpacity="0.28" strokeWidth="1.2">
          <path d="M 170 210 Q 200 224 240 214" />
          <path d="M 128 400 Q 158 412 190 406" />
          {config.fit !== 'classic' && <path d="M 250 330 Q 262 356 254 392" />}
        </g>

        {/* швы */}
        <g fill="none" stroke={darker} strokeOpacity="0.28" strokeWidth="1.1">
          <path d="M 132 158 Q 146 190 146 226" />
          <path d="M 288 158 Q 274 190 274 226" />
          <path d={isTee ? 'M 150 168 Q 210 190 270 168' : 'M 148 176 Q 210 198 272 176'} strokeOpacity="0.16" />
        </g>

        {/* манжеты */}
        <g strokeLinecap="round" fill="none" stroke={darker} strokeOpacity="0.9">
          <path
            d={isTee ? 'M 88 238 L 142 252' : 'M 74 336 L 132 360'}
            strokeWidth={isTee ? 12 : 17}
            strokeOpacity="0.55"
          />
          <path
            d={isTee ? 'M 332 238 L 278 252' : 'M 346 336 L 288 360'}
            strokeWidth={isTee ? 12 : 17}
            strokeOpacity="0.55"
          />
        </g>

        {/* пояс */}
        <g clipPath={`url(#${cid}-clip)`}>
          <rect x="90" y={isTee ? 428 : 432} width="240" height="40" fill={darker} opacity="0.5" />
          <rect x="90" y={isTee ? 428 : 432} width="240" height="3" fill={darker} opacity="0.5" />
        </g>

        {/* горловина */}
        <path
          d={isTee ? 'M 168 128 C 182 158 238 158 252 128' : 'M 166 122 C 178 152 242 152 254 122'}
          fill="none"
          stroke={darker}
          strokeOpacity="0.75"
          strokeWidth={neckStroke}
          strokeLinecap="round"
        />

        {/* молния */}
        {hasZip && front && (
          <g>
            <line x1="210" y1="132" x2="210" y2="450" stroke={darker} strokeWidth="6" strokeOpacity="0.55" />
            <line x1="210" y1="132" x2="210" y2="450" stroke={shade(base, 0.28)} strokeWidth="1.4" strokeOpacity="0.7" />
            <circle cx="210" cy="140" r="4" fill={shade(base, 0.3)} stroke={darker} strokeWidth="1" />
          </g>
        )}

        {/* карманы */}
        {front && details.pockets === 'kangaroo' && (
          <g>
            <path d="M 152 358 L 268 358 L 274 420 Q 210 434 146 420 Z" fill={darker} opacity="0.32" />
            <path d="M 152 358 L 268 358 L 274 420 Q 210 434 146 420 Z" fill="none" stroke={darker} strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M 158 362 L 178 414" stroke={darker} strokeOpacity="0.5" strokeWidth="2" fill="none" />
            <path d="M 262 362 L 242 414" stroke={darker} strokeOpacity="0.5" strokeWidth="2" fill="none" />
          </g>
        )}
        {front && details.pockets === 'hidden' && (
          <g stroke={darker} strokeOpacity="0.6" strokeWidth="1.8" fill="none" strokeLinecap="round">
            <path d="M 136 378 L 160 416" />
            <path d="M 284 378 L 260 416" />
          </g>
        )}

        {/* шнурки */}
        {front && hasHood && details.drawstrings !== 'none' && (
          <g>
            <path d="M 198 142 Q 190 196 194 252" fill="none" stroke={drawstringColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M 222 142 Q 230 200 226 258" fill="none" stroke={drawstringColor} strokeWidth="4" strokeLinecap="round" />
            <rect x="191" y="250" width="6" height="14" rx="2" fill={drawstringColor} opacity="0.85" />
            <rect x="223" y="256" width="6" height="14" rx="2" fill={drawstringColor} opacity="0.85" />
          </g>
        )}

        {/* вышивка */}
        {embroidery && (
          <g transform={`rotate(${embroidery.rotate} ${embroidery.x} ${embroidery.y})`}>
            <text
              x={embroidery.x}
              y={embroidery.y}
              textAnchor={embroidery.anchor}
              fontFamily={embroidery.family}
              fontSize={embroidery.size}
              fontWeight={embroidery.family.includes('Georgia') ? 400 : 600}
              letterSpacing={embroidery.spacing}
              fill={embroidery.ink}
              opacity="0.92"
            >
              {embroidery.text}
            </text>
          </g>
        )}
      </g>
    </svg>
  )
}
