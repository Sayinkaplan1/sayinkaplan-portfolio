import { motion } from 'framer-motion'

export function AtlasPreviewIllustration() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-rule bg-[#dce8ef] select-none">
      {/* Subtle cartographic graticule grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(47,96,120,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(47,96,120,0.16) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top miniature HUD bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-water-deep/15 bg-paper/85 px-3.5 py-2 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-sage" />
          <span className="font-mono text-[11px] font-medium tracking-wide text-ink">
            AFET STOK ATLASI // 3D GÖRÜNÜM
          </span>
        </div>
        <span className="font-mono text-[10px] text-ink-muted">39.0°N 35.2°E</span>
      </div>

      {/* Stylized 3D extruded cartographic silhouette of Turkey */}
      <div className="relative px-4 pt-5 pb-4 sm:px-6 sm:pt-7 sm:pb-6">
        <svg
          viewBox="0 0 640 275"
          className="h-auto w-full drop-shadow-[0_14px_18px_rgba(32,57,72,0.16)]"
          role="img"
          aria-label="Afet Stok Atlası 3D Türkiye haritası önizlemesi"
        >
          {/* Sea labels */}
          <text
            x="315"
            y="34"
            textAnchor="middle"
            className="fill-[#4d758b] font-mono text-[9.5px] tracking-[0.28em]"
          >
            KARADENİZ
          </text>
          <text
            x="275"
            y="256"
            textAnchor="middle"
            className="fill-[#4d758b] font-mono text-[9.5px] tracking-[0.28em]"
          >
            AKDENİZ
          </text>
          <text
            x="34"
            y="160"
            textAnchor="middle"
            transform="rotate(-90 34 160)"
            className="fill-[#4d758b] font-mono text-[9px] tracking-[0.24em]"
          >
            EGE
          </text>

          {/* 3D Extrusion Base Depth Shadow */}
          <path
            d="M72 95 L112 72 L152 84 L198 68 L266 56 L354 58 L428 70 L504 64 L558 74 L582 108 L575 152 L584 185 L540 202 L478 198 L422 204 L388 228 L354 214 L300 220 L234 226 L176 218 L124 224 L82 204 L68 158 L80 122 Z"
            transform="translate(0, 12)"
            fill="#b7afa1"
            stroke="#9f9789"
            strokeWidth="1"
          />

          {/* Main Land Surface */}
          <path
            d="M72 95 L112 72 L152 84 L198 68 L266 56 L354 58 L428 70 L504 64 L558 74 L582 108 L575 152 L584 185 L540 202 L478 198 L422 204 L388 228 L354 214 L300 220 L234 226 L176 218 L124 224 L82 204 L68 158 L80 122 Z"
            fill="#f2efe7"
            stroke="#bfb7a7"
            strokeWidth="1.25"
          />

          {/* Subtle internal province mesh lines */}
          <g stroke="#d5cfc2" strokeWidth="0.9" fill="none">
            <path d="M152 84 L168 145 L124 224" />
            <path d="M198 68 L226 135 L234 226" />
            <path d="M266 56 L285 138 L300 220" />
            <path d="M354 58 L368 140 L388 228" />
            <path d="M428 70 L446 138 L422 204" />
            <path d="M504 64 L506 142 L478 198" />
            <path d="M80 122 L226 135 L368 140 L506 142 L575 152" />
            <path d="M82 178 L230 182 L378 176 L540 184" />
          </g>

          {/* Inland lakes: Tuz Gölü & Van Gölü */}
          <ellipse cx="294" cy="147" rx="10" ry="13" fill="#c7d9e3" stroke="#99b6c6" strokeWidth="0.8" />
          <ellipse cx="536" cy="146" rx="17" ry="11" fill="#c7d9e3" stroke="#99b6c6" strokeWidth="0.8" />

          {/* Highlighted focus zone (Southeast earthquake simulation region) */}
          <path
            d="M368 140 L446 138 L478 198 L422 204 L388 228 L354 214 Z"
            fill="#ae242a"
            fillOpacity="0.16"
            stroke="#ae242a"
            strokeWidth="1.2"
          />

          {/* Animated seismic pulse ring near Kahramanmaraş / Hatay */}
          <motion.circle
            cx="404"
            cy="182"
            r="12"
            fill="none"
            stroke="#ae242a"
            strokeWidth="1.5"
            initial={{ r: 8, opacity: 0.75 }}
            animate={{ r: 30, opacity: 0 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          />

          {/* Supply convoy routes (Ankara & Istanbul -> Southeast) */}
          <path
            d="M158 92 Q285 104 404 182"
            fill="none"
            stroke="#1f6348"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <path
            d="M276 112 Q346 130 404 182"
            fill="none"
            stroke="#1f6348"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />

          {/* Depot Pins: Healthy (Sage) */}
          {[
            { x: 158, y: 92, label: 'IST' },
            { x: 276, y: 112, label: 'ANK' },
            { x: 102, y: 154, label: 'IZM' },
            { x: 468, y: 104, label: 'ERZ' },
          ].map((pin) => (
            <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
              <circle r="4.5" fill="#1f6348" stroke="#f5f2eb" strokeWidth="1.5" />
              <text
                y="-9"
                textAnchor="middle"
                className="fill-[#1b1a17] font-mono text-[8.5px] font-semibold"
              >
                {pin.label}
              </text>
            </g>
          ))}

          {/* Depot Pins: Critical (Terracotta) */}
          {[
            { x: 404, y: 182, label: 'KMR' },
            { x: 386, y: 206, label: 'HTY' },
            { x: 432, y: 186, label: 'GZT' },
          ].map((pin) => (
            <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
              <circle r="5" fill="#ae242a" stroke="#f5f2eb" strokeWidth="1.5" />
            </g>
          ))}

          {/* Animated Convoy Dot */}
          <motion.circle
            r="4"
            fill="#1b1a17"
            stroke="#f5f2eb"
            strokeWidth="1.4"
            initial={{ cx: 276, cy: 112 }}
            animate={{ cx: [276, 344, 404], cy: [112, 134, 182] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>

        {/* Bottom legend strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-water-deep/15 pt-2.5 text-[11px] text-ink-soft">
          <div className="flex items-center gap-3.5 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sage" />
              Yeterli Depo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              Kritik Bölge
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 bg-sage" />
              3D Sevkiyat Hattı
            </span>
          </div>
          <span className="font-mono text-[10px] text-water-deep">
            Three.js + MapLibre GL + T-SQL
          </span>
        </div>
      </div>
    </div>
  )
}
