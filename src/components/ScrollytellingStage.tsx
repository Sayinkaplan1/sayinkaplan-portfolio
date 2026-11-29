import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Database,
  Globe,
  Layers,
  Map as MapIcon,
  Navigation,
  ShieldCheck,
} from 'lucide-react'
import type { ProjectItem } from '../data/projects'
import { EASE_OUT_EXPO } from './MotionPrimitives'

export type StageKey = '3d-map' | 'simulation' | 'street-map' | 'architecture'

interface StoryChapter {
  key: StageKey
  step: string
  tag: string
  title: string
  description: string
  bullets: string[]
  hudCode: string
  hudRight: string
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    key: '3d-map',
    step: '01',
    tag: 'Three.js + WebGL',
    title: '81 İl 3D Haritası ve Seçici GPU Odak',
    description:
      'Türkiye’nin tüm illeri SVG sınır verisinden gerçek 3D yükseltilmiş bloklar olarak üretilir. Bir ile tıklandığında özel 2 geçişli GPU Gaussian blur ile çevre 80 il yumuşakça bulanıklaşırken seçili il 360° incelenebilir.',
    bullets: [
      'Gerçek zamanlı hazırlık puanı renklendirmesi (Yeterli / Dikkat / Kritik)',
      'Mobil GPU’lar için yarım çözünürlüklü blur ve paylaşımlı materyal havuzu',
    ],
    hudCode: 'SAHNE 01 // 3D ATLAS',
    hudRight: '81 İL · 360° ORBİT',
  },
  {
    key: 'simulation',
    step: '02',
    tag: 'Deprem Senaryosu',
    title: 'Kahramanmaraş 7.7 Mw Simülasyonu ve 3D Konvoylar',
    description:
      'İzole Simülasyon Modu, 11 etkilenen ilde oluşan kritik stok açıklarını otomatik hesaplar, en yakın sağlıklı donör illeri eşleştirir ve 3D yardım tırlarını hareketli rotalar üzerinde sevk eder.',
    bullets: [
      'Merkez üssü 3D sismik şok dalgaları ve otomatik açık tespiti',
      'Tek tıkla toplu konvoy sevkiyatı ve canlı 3D takip kamerası',
    ],
    hudCode: 'SAHNE 02 // SİMÜLASYON',
    hudRight: '7.7 Mw · 11 İL · 3D TIR',
  },
  {
    key: 'street-map',
    step: '03',
    tag: 'MapLibre GL + OSRM',
    title: 'Sokak Seviyesinde İlçe Haritası ve Gerçek Karayolu',
    description:
      'Herhangi bir ile sağ tıklandığında tembel yüklenen (lazy-loaded) MapLibre GL sokak ve 3D bina haritası açılır. Depolar arasındaki mesafe ve süreler OSRM üzerinden gerçek karayolu rotasıyla çizilir.',
    bullets: [
      '167 afet deposunun gerçek koordinatları ve kapasite kartları',
      'OSRM tabanlı gerçek karayolu mesafe (km) ve tahmini varış süresi',
    ],
    hudCode: 'SAHNE 03 // SOKAK & OSRM',
    hudRight: '167 DEPO · KARAYOLU',
  },
  {
    key: 'architecture',
    step: '04',
    tag: 'ASP.NET Core 9 + SQL Server 2025',
    title: 'Uçtan Uca T-SQL ve Sertleştirilmiş Canlı API',
    description:
      'Veriler 6 normalize tablo, özet View’lar ve atomik TRANSACTION + CURSOR kullanan Stored Procedure’ler üzerinden Dapper ile sunulur. Rate Limiting, sıkı CORS ve girdi doğrulaması canlıda aktiftir.',
    bullets: [
      'SQL Injection’a karşı %100 parametreli Stored Procedure mimarisi',
      'Cloudflare Pages + EU Cloud ASP.NET Core 9 + SQL Server 2025',
    ],
    hudCode: 'SAHNE 04 // BULUT MİMARİ',
    hudRight: 'T-SQL · RATE LIMIT · SSL',
  },
]

function InteractiveStageVisual({
  activeKey,
  onSelect,
}: {
  activeKey: StageKey
  onSelect: (key: StageKey) => void
}) {
  const isSim = activeKey === 'simulation'

  return (
    <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_20px_50px_-28px_rgba(27,26,23,0.28)]">
      {/* Top Stage HUD */}
      <div className="flex items-center justify-between border-b border-rule bg-stone/50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full transition-colors duration-500 ${
              isSim ? 'bg-terracotta' : 'bg-sage'
            }`}
          />
          <AnimatePresence mode="wait">
            <motion.span
              key={activeKey}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11px] font-semibold tracking-wider text-ink"
            >
              {STORY_CHAPTERS.find((c) => c.key === activeKey)?.hudCode}
            </motion.span>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={`r-${activeKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="font-mono text-[10px] tracking-wider text-ink-muted"
          >
            {STORY_CHAPTERS.find((c) => c.key === activeKey)?.hudRight}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Main Dynamic Visual Viewport */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#dce8ef]">
        {/* Cartographic graticule */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(47,96,120,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(47,96,120,0.16) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <AnimatePresence mode="wait">
          {(activeKey === '3d-map' || activeKey === 'simulation') && (
            <motion.div
              key="turkey-canvas"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{
                opacity: 1,
                scale: isSim ? 1.24 : 1,
                x: isSim ? '-10%' : '0%',
                y: isSim ? '-9%' : '0%',
              }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
              className="flex h-full w-full items-center justify-center p-5 sm:p-7 will-change-transform"
            >
              <svg
                viewBox="0 0 640 275"
                className="h-auto w-full drop-shadow-[0_16px_22px_rgba(32,57,72,0.18)]"
                role="img"
                aria-label="Afet Stok Atlası etkileşimli harita sahnesi"
              >
                <text
                  x="315"
                  y="32"
                  textAnchor="middle"
                  className="fill-[#4d758b] font-mono text-[9.5px] tracking-[0.28em]"
                >
                  KARADENİZ
                </text>
                <text
                  x="275"
                  y="258"
                  textAnchor="middle"
                  className="fill-[#4d758b] font-mono text-[9.5px] tracking-[0.28em]"
                >
                  AKDENİZ
                </text>

                {/* 3D Extruded Base */}
                <path
                  d="M72 95 L112 72 L152 84 L198 68 L266 56 L354 58 L428 70 L504 64 L558 74 L582 108 L575 152 L584 185 L540 202 L478 198 L422 204 L388 228 L354 214 L300 220 L234 226 L176 218 L124 224 L82 204 L68 158 L80 122 Z"
                  transform="translate(0, 12)"
                  fill="#b7afa1"
                  stroke="#9f9789"
                  strokeWidth="1"
                />

                {/* Top Land Surface */}
                <path
                  d="M72 95 L112 72 L152 84 L198 68 L266 56 L354 58 L428 70 L504 64 L558 74 L582 108 L575 152 L584 185 L540 202 L478 198 L422 204 L388 228 L354 214 L300 220 L234 226 L176 218 L124 224 L82 204 L68 158 L80 122 Z"
                  fill="#f2efe7"
                  stroke="#bfb7a7"
                  strokeWidth="1.25"
                />

                {/* Internal province lines */}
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

                {/* Lakes */}
                <ellipse cx="294" cy="147" rx="10" ry="13" fill="#c7d9e3" stroke="#99b6c6" strokeWidth="0.8" />
                <ellipse cx="536" cy="146" rx="17" ry="11" fill="#c7d9e3" stroke="#99b6c6" strokeWidth="0.8" />

                {/* Highlighted Southeast zone */}
                <motion.path
                  d="M368 140 L446 138 L478 198 L422 204 L388 228 L354 214 Z"
                  fill="#ae242a"
                  animate={{ fillOpacity: isSim ? 0.3 : 0.14 }}
                  transition={{ duration: 0.5 }}
                  stroke="#ae242a"
                  strokeWidth={isSim ? 1.8 : 1.1}
                />

                {/* Seismic Shockwaves (intensify in simulation chapter) */}
                {[0, 0.85, 1.7].map((delay) => (
                  <motion.circle
                    key={delay}
                    cx="404"
                    cy="182"
                    fill="none"
                    stroke="#ae242a"
                    strokeWidth={isSim ? 1.8 : 1.1}
                    initial={{ r: 6, opacity: 0.7 }}
                    animate={{
                      r: isSim ? 54 : 26,
                      opacity: 0,
                    }}
                    transition={{
                      duration: isSim ? 2.1 : 3.2,
                      delay,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                ))}

                {/* Supply Corridors */}
                <path
                  d="M158 92 Q285 104 404 182"
                  fill="none"
                  stroke="#1f6348"
                  strokeWidth={isSim ? 2.2 : 1.5}
                  strokeDasharray="5 4"
                />
                <path
                  d="M276 112 Q346 130 404 182"
                  fill="none"
                  stroke="#1f6348"
                  strokeWidth={isSim ? 2.2 : 1.5}
                  strokeDasharray="5 4"
                />
                {isSim && (
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
                    d="M468 104 Q445 142 404 182"
                    fill="none"
                    stroke="#1f6348"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                )}

                {/* Healthy Donor Pins */}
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

                {/* Critical Pins */}
                {[
                  { x: 404, y: 182, label: 'KMR' },
                  { x: 386, y: 206, label: 'HTY' },
                  { x: 432, y: 186, label: 'GZT' },
                ].map((pin) => (
                  <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
                    <circle r={isSim ? 5.5 : 4.6} fill="#ae242a" stroke="#f5f2eb" strokeWidth="1.5" />
                  </g>
                ))}

                {/* Moving Convoy Trucks */}
                <motion.circle
                  r="4.2"
                  fill="#1b1a17"
                  stroke="#f5f2eb"
                  strokeWidth="1.4"
                  animate={{ cx: [276, 344, 404], cy: [112, 134, 182] }}
                  transition={{ duration: isSim ? 2.4 : 4.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                {isSim && (
                  <motion.circle
                    r="4"
                    fill="#1b1a17"
                    stroke="#f5f2eb"
                    strokeWidth="1.4"
                    animate={{ cx: [158, 285, 404], cy: [92, 114, 182] }}
                    transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </svg>
            </motion.div>
          )}

          {activeKey === 'street-map' && (
            <motion.div
              key="street-canvas"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="relative flex h-full w-full flex-col justify-between bg-[#e9e6dd] p-5 sm:p-6"
            >
              {/* Architectural Street Blocks SVG */}
              <svg
                viewBox="0 0 600 320"
                className="h-full w-full"
                role="img"
                aria-label="MapLibre sokak ve OSRM rota görselleştirmesi"
              >
                {/* City Blocks */}
                <g fill="#dcd7ca" stroke="#c8c2b2" strokeWidth="1">
                  <rect x="28" y="24" width="120" height="72" rx="6" />
                  <rect x="172" y="24" width="144" height="72" rx="6" />
                  <rect x="342" y="24" width="110" height="72" rx="6" />
                  <rect x="476" y="24" width="96" height="72" rx="6" />
                  <rect x="28" y="122" width="96" height="90" rx="6" />
                  <rect x="148" y="122" width="168" height="90" rx="6" />
                  <rect x="342" y="122" width="110" height="90" rx="6" />
                  <rect x="476" y="122" width="96" height="90" rx="6" />
                  <rect x="28" y="236" width="180" height="62" rx="6" />
                  <rect x="232" y="236" width="150" height="62" rx="6" />
                  <rect x="406" y="236" width="166" height="62" rx="6" />
                </g>

                {/* River / Canal */}
                <path
                  d="M0 282 Q170 250 320 278 T600 245"
                  fill="none"
                  stroke="#b7d2e2"
                  strokeWidth="18"
                  strokeLinecap="round"
                />

                {/* Animated OSRM Road Route */}
                <motion.path
                  d="M92 86 L160 86 L160 112 L330 112 L330 222 L470 222 L470 162"
                  fill="none"
                  stroke="#1f6348"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.25, ease: EASE_OUT_EXPO }}
                />

                {/* Depot A */}
                <g transform="translate(92, 86)">
                  <circle r="11" fill="#1f6348" fillOpacity="0.18" />
                  <circle r="6" fill="#1f6348" stroke="#f5f2eb" strokeWidth="2" />
                </g>
                {/* Depot B */}
                <g transform="translate(470, 162)">
                  <circle r="12" fill="#ae242a" fillOpacity="0.2" />
                  <circle r="6.5" fill="#ae242a" stroke="#f5f2eb" strokeWidth="2" />
                </g>
              </svg>

              {/* Floating Street Telemetry Pill */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.45, ease: EASE_OUT_EXPO }}
                className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rule bg-paper/95 px-3.5 py-2.5 shadow-sm backdrop-blur-xs"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-ink">
                  <Navigation className="h-3.5 w-3.5 text-sage" />
                  <span>OSRM Gerçek Karayolu Rotası</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-ink-soft">
                  <span className="text-sage">● Merkez Depo (%88)</span>
                  <span className="text-terracotta">● Hedef İstasyon (%34)</span>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeKey === 'architecture' && (
            <motion.div
              key="arch-canvas"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="flex h-full w-full flex-col justify-center gap-3 bg-paper p-5 sm:p-7"
            >
              {[
                {
                  icon: Globe,
                  title: 'Cloudflare Pages (CDN + SSL)',
                  meta: 'afet.sayinkaplan.com',
                  detail: 'React 19 · Three.js · Lazy MapLibre GL · Güvenlik Başlıkları',
                  badge: '200 OK',
                },
                {
                  icon: ShieldCheck,
                  title: 'ASP.NET Core 9 C# Web API',
                  meta: 'EU Cloud Hosting',
                  detail: 'Dapper · Rate Limiting · Sıkı CORS · DataAnnotations Doğrulama',
                  badge: 'HTTPS',
                },
                {
                  icon: Database,
                  title: 'Microsoft SQL Server 2025 (T-SQL)',
                  meta: '6 Tablo · 2 View · 4 SP',
                  detail: 'Parametreli Stored Procedure · TRANSACTION + CURSOR · 0 SQLi',
                  badge: 'CONNECTED',
                },
              ].map((tier, idx) => {
                const Icon = tier.icon
                return (
                  <motion.div
                    key={tier.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.12, duration: 0.48, ease: EASE_OUT_EXPO }}
                    className="relative rounded-xl border border-rule bg-canvas/80 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-rule bg-paper text-ink">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-ink sm:text-[13px]">{tier.title}</p>
                          <p className="font-mono text-[10px] text-ink-muted">{tier.meta}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-medium text-sage">
                        {tier.badge}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[10.5px] text-ink-soft">{tier.detail}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Stage Selector Bar */}
      <div className="grid grid-cols-4 border-t border-rule bg-paper">
        {STORY_CHAPTERS.map((chapter) => {
          const isCurrent = chapter.key === activeKey
          return (
            <button
              key={chapter.key}
              type="button"
              onClick={() => onSelect(chapter.key)}
              className={`relative cursor-pointer px-2 py-2.5 text-center font-mono text-[10px] transition-colors hover:bg-stone/50 ${
                isCurrent ? 'font-semibold text-ink' : 'text-ink-muted'
              }`}
            >
              {isCurrent && (
                <motion.div
                  layoutId="stage-active-indicator"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  className="absolute inset-x-2 top-0 h-[2px] bg-terracotta"
                />
              )}
              <span>{chapter.step}</span>
              <span className="hidden sm:inline"> · {chapter.key === '3d-map' ? '3D' : chapter.key === 'simulation' ? 'Deprem' : chapter.key === 'street-map' ? 'Sokak' : 'SQL'}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ChapterCard({
  chapter,
  isActive,
  onEnter,
  onSelect,
}: {
  chapter: StoryChapter
  isActive: boolean
  onEnter: (key: StageKey) => void
  onSelect: (key: StageKey) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-42% 0px -42% 0px' })

  useEffect(() => {
    if (inView) {
      onEnter(chapter.key)
    }
  }, [inView, chapter.key, onEnter])

  const Icon =
    chapter.key === '3d-map'
      ? Layers
      : chapter.key === 'simulation'
        ? Activity
        : chapter.key === 'street-map'
          ? MapIcon
          : Database

  return (
    <motion.div
      ref={ref}
      onClick={() => onSelect(chapter.key)}
      animate={{
        opacity: isActive ? 1 : 0.48,
        scale: isActive ? 1 : 0.985,
      }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      className={`cursor-pointer rounded-2xl border p-6 transition-colors duration-300 ${
        isActive
          ? 'border-rule-strong bg-paper shadow-[0_12px_36px_-24px_rgba(27,26,23,0.3)]'
          : 'border-rule bg-paper/55 hover:opacity-80'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              isActive
                ? 'border-ink bg-ink text-paper'
                : 'border-rule bg-canvas text-ink-soft'
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs font-semibold text-terracotta">
            BÖLÜM {chapter.step}
          </span>
        </div>
        <span className="rounded-md bg-stone px-2.5 py-0.5 font-mono text-[11px] text-ink-soft">
          {chapter.tag}
        </span>
      </div>

      <h3 className="mt-4 font-serif text-xl font-semibold text-ink sm:text-2xl">
        {chapter.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{chapter.description}</p>

      <ul className="mt-4 space-y-1.5 border-t border-rule pt-3.5">
        {chapter.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-xs text-ink-muted">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function ScrollytellingShowcase({
  project,
  liveUrl,
  isLocalPreview,
  onOpenArchitecture,
}: {
  project: ProjectItem
  liveUrl: string
  isLocalPreview: boolean
  onOpenArchitecture: () => void
}) {
  const [activeKey, setActiveKey] = useState<StageKey>('3d-map')

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Sticky Visual Stage (stays pinned as user scrolls chapters on desktop) */}
      <div className="lg:sticky lg:top-24 lg:col-span-6">
        <InteractiveStageVisual activeKey={activeKey} onSelect={setActiveKey} />

        {/* Project CTA Bar pinned beneath sticky stage */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rule bg-paper p-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/85 sm:text-sm"
            >
              <Globe className="h-4 w-4" />
              {isLocalPreview ? 'Yerel Demoyu Aç (5173)' : 'Canlı Uygulamayı Aç'}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenArchitecture}
              className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-canvas/70 px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-stone sm:text-sm"
            >
              <Layers className="h-4 w-4" />
              Sistem Mimarisi
            </button>
          </div>

          <span className="font-mono text-[11px] text-ink-muted">
            {project.productionUrl.replace('https://', '')}
          </span>
        </div>

        {/* Stack pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-soft"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Right Scrollable Story Chapters */}
      <div className="space-y-5 lg:col-span-6 lg:space-y-8 lg:pb-16">
        {STORY_CHAPTERS.map((chapter) => (
          <ChapterCard
            key={chapter.key}
            chapter={chapter}
            isActive={activeKey === chapter.key}
            onEnter={setActiveKey}
            onSelect={setActiveKey}
          />
        ))}
      </div>
    </div>
  )
}
