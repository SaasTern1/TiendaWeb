import type { ReactElement } from 'react'
import type { ArtKey } from '../data/products'

type Props = {
  art: ArtKey
  label?: string
  className?: string
}

const outline = '#1b1720'

function Dress() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="199" rx="64" ry="8" fill="#1b1720" opacity=".14" />
      <path d="M84 24 96 29 91 53 78 48Z" fill="#e9603c" />
      <path d="M136 24 124 29 129 53 142 48Z" fill="#e9603c" />
      <path d="M78 46Q110 62 142 46L150 92Q128 103 110 99 92 103 70 92Z" fill="#f2704a" />
      <path d="M94 50Q110 61 126 50L127 66Q110 74 93 66Z" fill="#ff8b67" opacity=".65" />
      <path d="M70 92Q110 102 150 92L172 186Q110 202 48 186Z" fill="#f2704a" />
      <path d="M70 92Q110 102 150 92L153 108Q110 118 67 108Z" fill="#e9603c" opacity=".7" />
      <path d="M104 90h12l3 10h-18Z" fill="#d95433" />
      <path d="M86 118Q78 156 66 188M134 118Q142 156 154 188M110 118V193M99 119Q94 156 90 190" stroke="#d95433" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7" />
      <circle cx="110" cy="101" r="4.2" fill="#fff3dc" stroke="#c84a2d" strokeWidth="1.4" />
      <path d="M60 158Q72 165 84 158M136 158Q148 165 160 158" stroke="#ff9a7a" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".6" />
    </svg>
  )
}

function Blazer() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="200" rx="66" ry="7" fill="#1b1720" opacity=".12" />
      <path d="M82 42 46 62 30 128 54 134 58 182 162 182 166 134 190 128 174 62 138 42 110 58Z" fill="#efe4cf" />
      <path d="M82 42 62 60 74 112 86 78Z" fill="#e3d5bd" />
      <path d="M138 42 158 60 146 112 134 78Z" fill="#e3d5bd" />
      <path d="M94 46 110 68 126 46 138 60 118 180 102 180 82 60Z" fill="#dccdb2" />
      <path d="M86 78 110 98 102 180 82 60Z" fill="#f7eee0" />
      <path d="M134 78 110 98 118 180 138 60Z" fill="#f7eee0" />
      <path d="M110 68V180" stroke={outline} strokeWidth="1.4" opacity=".25" />
      <circle cx="106" cy="132" r="4" fill="#3b3229" />
      <circle cx="116" cy="158" r="4" fill="#3b3229" />
      <path d="M74 150h16v6H72Z" fill="#d8c8ad" />
      <path d="M146 150h-16v6h18Z" fill="#d8c8ad" />
      <path d="M30 128 54 134 58 182 40 176Z" fill="#e7dac4" />
      <path d="M190 128 166 134 162 182 180 176Z" fill="#e7dac4" />
      <path d="M48 70 56 130M172 70 164 130" stroke="#cbb998" strokeWidth="1.6" opacity=".6" fill="none" />
    </svg>
  )
}

function Shirt() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="202" rx="62" ry="6" fill="#1b1720" opacity=".1" />
      <path d="M84 46 50 58 36 104 58 116 64 100 62 180 158 180 156 100 162 116 184 104 170 58 136 46 110 66Z" fill="#fbf9f4" />
      <path d="M84 46 66 56 78 84 92 68Z" fill="#ffffff" stroke="#cdd9e8" strokeWidth="1.4" />
      <path d="M136 46 154 56 142 84 128 68Z" fill="#ffffff" stroke="#cdd9e8" strokeWidth="1.4" />
      <path d="M92 68 110 82 128 68 124 60 110 70 96 60Z" fill="#e6edf5" />
      <path d="M110 82V180" stroke="#c9d5e3" strokeWidth="1.6" />
      {[98, 118, 138, 158].map((y) => (
        <circle key={y} cx="110" cy={y} r="3" fill="#e3e6ea" stroke="#b9c3cf" strokeWidth="1" />
      ))}
      <path d="M136 112h18v18h-18Z" fill="none" stroke="#c9d5e3" strokeWidth="1.4" />
      <path d="M36 104 58 116 62 150 46 142Z" fill="#eef2f7" />
      <path d="M184 104 162 116 158 150 174 142Z" fill="#eef2f7" />
      <path d="M58 116 62 150M162 116 158 150M70 174h80" stroke="#d4dde8" strokeWidth="1.4" fill="none" />
      <path d="M82 60 76 100M138 60 144 100" stroke="#e1e8f1" strokeWidth="1.2" fill="none" />
    </svg>
  )
}

function Cargo() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="202" rx="60" ry="7" fill="#1b1720" opacity=".12" />
      <path d="M76 32h68l8 26-12 8 6 124h-28l-8-88-8 88H74l6-124-12-8Z" fill="#77814f" />
      <path d="M76 32h68l5 18H71Z" fill="#6a7445" />
      <path d="M110 50v52" stroke="#58613a" strokeWidth="2" />
      <path d="M74 58 68 182M146 58l6 124" stroke="#5d673f" strokeWidth="1.8" opacity=".65" />
      <path d="M74 104h26v24H72Z" fill="#848f5c" stroke="#58613a" strokeWidth="1.4" />
      <path d="M74 104h26v8H73Z" fill="#939e6b" stroke="#58613a" strokeWidth="1.2" />
      <path d="M120 104h26l-2 24h-26Z" fill="#848f5c" stroke="#58613a" strokeWidth="1.4" />
      <path d="M120 104h26l-1 8h-27Z" fill="#939e6b" stroke="#58613a" strokeWidth="1.2" />
      <path d="M84 46c8 6 44 6 52 0" stroke="#d8ddb8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M90 164h14M124 164h14" stroke="#9ca774" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function Skirt() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="200" rx="72" ry="8" fill="#1b1720" opacity=".14" />
      <path d="M78 44h64l4 24-74 0Z" fill="#2a2830" />
      <path d="M72 68q38 12 76 0l26 116q-38 14-64 14t-64-14Z" fill="#211f27" />
      <path d="M86 70 64 190M100 72 88 198M114 72 114 198M128 72 140 198M142 70 160 190" stroke="#3a3742" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 72 76 192M107 72 101 198M121 72 127 198M136 72 150 194" stroke="#4a4754" strokeWidth="1.2" opacity=".8" />
      <circle cx="110" cy="56" r="3.2" fill="#b9a98e" />
      <path d="M82 56h56" stroke="#3c3944" strokeWidth="1.4" />
    </svg>
  )
}

function Top() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="194" rx="52" ry="6" fill="#1b1720" opacity=".12" />
      <path d="M74 46h18l18 22 18-22h18l8 30-8 96H74l-8-96Z" fill="#9184ea" />
      <path d="M74 46h18l18 22 18-22h18l2 8-20 28-20-24-20 24-20-28Z" fill="#a79cf2" />
      {[84, 94, 104, 114, 124, 134].map((x) => (
        <path key={x} d={`M${x} 76 ${x - 2} 170`} stroke="#7c6fd4" strokeWidth="1.4" opacity=".7" />
      ))}
      <path d="M70 80Q55 82 50 98l10 38 12-4M150 80Q165 82 170 98l-10 38-12-4" fill="#9184ea" />
      <path d="M74 172h72" stroke="#7d70d6" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

function Hoodie() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="200" rx="68" ry="8" fill="#1b1720" opacity=".14" />
      <path d="M84 38Q110 16 136 38L148 70H72Z" fill="#e9c358" />
      <path d="M94 44Q110 34 126 44L120 68H100Z" fill="#d9b249" />
      <path d="M72 62 40 76 28 132 54 142 62 108 60 178H160L158 108 166 142 192 132 180 76 148 62Z" fill="#f6d36b" />
      <path d="M62 108 54 142 32 134 42 94Z" fill="#ecc95e" />
      <path d="M158 108 166 142 188 134 178 94Z" fill="#ecc95e" />
      <path d="M78 130h64v24H78Z" fill="#eac65a" stroke="#d3ae44" strokeWidth="1.4" />
      <path d="M72 170h76v8H72Z" fill="#e6bf50" />
      <path d="M100 66 98 98M120 66 122 98" stroke="#fff6e0" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="98" cy="99" r="2.6" fill="#d9b249" />
      <circle cx="122" cy="99" r="2.6" fill="#d9b249" />
      <circle cx="110" cy="106" r="12" fill="#f2704a" />
      <path d="M110 96v20M100 106h20" stroke="#fff3dc" strokeWidth="2" />
      <path d="M60 166v8M160 166v8" stroke="#d3ae44" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function Sneakers() {
  const shoe = (dx: number, fill: string) => (
    <g transform={`translate(${dx} 0)`}>
      <path d="M26 138q8-26 30-30 18-2 26 14 10-4 18 2 22 2 40 18 14 12 12 28-2 10-16 10H40q-18-2-18-18 0-14 4-24Z" fill={fill} />
      <path d="M28 162q30 8 62 4 34-4 62-22 4 4 4 10-2 10-16 10H40q-14-1-12-2Z" fill="#d9a066" />
      <path d="M56 112q12 2 20 14-14 4-24-2 0-8 4-12Z" fill="#ff5c33" />
      <path d="M82 122q22 8 44 24" stroke="#cfc6b8" strokeWidth="2" fill="none" />
      <path d="M70 112 96 128M78 106 104 122M86 101 112 117" stroke="#bdb3a4" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M100 132q28 2 52 20" stroke="#e2dbcf" strokeWidth="2" fill="none" />
      <circle cx="116" cy="112" r="2" fill="#9a948a" />
      <circle cx="126" cy="120" r="2" fill="#9a948a" />
    </g>
  )
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="188" rx="80" ry="8" fill="#1b1720" opacity=".14" />
      <g opacity=".7">{shoe(-8, '#e1dacd')}</g>
      {shoe(4, '#faf7f1')}
    </svg>
  )
}

function Sandals() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="194" rx="68" ry="7" fill="#1b1720" opacity=".12" />
      <g transform="rotate(-10 80 110)">
        <path d="M64 58q16-18 32 0 10 20 8 86-2 28-24 28t-24-28q-2-66 8-86Z" fill="#c28b5c" />
        <path d="M67 60q13-13 26 0" stroke="#8e5f3c" strokeWidth="5" fill="none" />
        <path d="M64 94q16 8 32 0M62 122q18 8 36 0" stroke="#8e5f3c" strokeWidth="5" fill="none" />
        <rect x="52" y="116" width="10" height="14" rx="2" fill="#e0b57f" stroke="#8e5f3c" strokeWidth="1.5" />
      </g>
      <g transform="rotate(8 140 110)">
        <path d="M126 64q16-18 32 0 10 20 8 86-2 28-24 28t-24-28q-2-66 8-86Z" fill="#cf9768" />
        <path d="M129 66q13-13 26 0" stroke="#9a6842" strokeWidth="5" fill="none" />
        <path d="M126 100q16 8 32 0M124 128q18 8 36 0" stroke="#9a6842" strokeWidth="5" fill="none" />
        <rect x="114" y="122" width="10" height="14" rx="2" fill="#e6bf8c" stroke="#9a6842" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

function Bag() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="196" rx="60" ry="7" fill="#1b1720" opacity=".14" />
      <path d="M66 82q0-46 44-46t44 46" stroke="#8d5c3a" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M66 82q0-46 44-46t44 46" stroke="#b98055" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
      <path d="M56 82h108l10 28v58q0 18-18 18H64q-18 0-18-18v-58Z" fill="#d8b078" />
      <path d="M46 110h128v42H46Z" fill="#cfa46a" />
      {[0, 1, 2, 3, 4, 5, 6].map((row) => (
        <g key={row}>
          <path d={`M52 ${96 + row * 14} Q110 ${108 + row * 14} 168 ${96 + row * 14}`} stroke="#b68a52" strokeWidth="2" fill="none" opacity=".8" />
          <path d={`M${60 + (row % 2) * 12} ${90 + row * 14} l6 12 M${88 + (row % 2) * 12} ${90 + row * 14} l6 12 M${116 + (row % 2) * 12} ${90 + row * 14} l6 12 M${144 + (row % 2) * 12} ${90 + row * 14} l6 12`} stroke="#b68a52" strokeWidth="1.5" opacity=".6" />
        </g>
      ))}
      <path d="M70 82q40 24 80 0l6 20q-46 26-92 0Z" fill="#b27845" />
      <rect x="102" y="104" width="16" height="14" rx="3" fill="#f2cf78" stroke="#9c6a3f" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="3" fill="#b27845" />
    </svg>
  )
}

function Glasses() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="158" rx="74" ry="8" fill="#1b1720" opacity=".12" />
      <path d="M28 84 46 78M192 84 174 78" stroke="#2a272e" strokeWidth="7" strokeLinecap="round" />
      <rect x="40" y="70" width="64" height="50" rx="20" fill="#f0a63e" stroke="#2a272e" strokeWidth="8" />
      <rect x="116" y="70" width="64" height="50" rx="20" fill="#f0a63e" stroke="#2a272e" strokeWidth="8" />
      <path d="M104 86q6-6 12 0" stroke="#2a272e" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M48 80q14-6 30 0" stroke="#ffe0a3" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />
      <path d="M124 80q14-6 30 0" stroke="#ffe0a3" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />
      <path d="M50 112q18 8 40 0" stroke="#c97b1d" strokeWidth="2" fill="none" opacity=".7" />
    </svg>
  )
}

function Jacket() {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <ellipse cx="110" cy="200" rx="66" ry="7" fill="#1b1720" opacity=".12" />
      <path d="M80 42 46 60 32 126 56 136 60 180H160L164 136 188 126 174 60 140 42 110 60Z" fill="#4c6fa8" />
      <path d="M82 42 60 56 72 76 86 64Z" fill="#6b8fc9" stroke="#2f436b" strokeWidth="1.6" />
      <path d="M138 42 160 56 148 76 134 64Z" fill="#6b8fc9" stroke="#2f436b" strokeWidth="1.6" />
      <path d="M110 60V180" stroke="#2a3f68" strokeWidth="2.2" />
      <path d="M70 84h28v26H70ZM122 84h28v26h-28Z" fill="#587db8" stroke="#2f436b" strokeWidth="1.4" />
      <path d="M70 92h28M122 92h28" stroke="#2f436b" strokeWidth="1.4" />
      <circle cx="84" cy="86" r="2.4" fill="#e8c874" />
      <circle cx="136" cy="86" r="2.4" fill="#e8c874" />
      {[84, 112, 140].map((y) => (
        <circle key={y} cx="110" cy={y} r="3.4" fill="#e8c874" stroke="#9d7f39" strokeWidth="1" />
      ))}
      <path d="M56 136 60 180 46 170 44 136ZM164 136 160 180 174 170 176 136Z" fill="#416197" />
      <path d="M54 96q14 4 18 20M166 96q-14 4-18 20M74 176h72" stroke="#e8c874" strokeWidth="1.4" strokeDasharray="3 3" fill="none" opacity=".85" />
    </svg>
  )
}

const ART: Record<ArtKey, () => ReactElement> = {
  dress: Dress,
  blazer: Blazer,
  shirt: Shirt,
  cargo: Cargo,
  skirt: Skirt,
  hoodie: Hoodie,
  sneakers: Sneakers,
  sandals: Sandals,
  bag: Bag,
  glasses: Glasses,
  top: Top,
  jacket: Jacket,
}

export function GarmentArt({ art, label, className }: Props) {
  const Art = ART[art]
  return (
    <div className={className ? `garment-art ${className}` : 'garment-art'} role="img" aria-label={label ?? 'Ilustración de prenda'}>
      <Art />
    </div>
  )
}
