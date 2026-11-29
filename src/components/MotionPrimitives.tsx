import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0.001 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
}: {
  to: number
  suffix?: string
  prefix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: 1.25,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {prefix}
      {new Intl.NumberFormat('tr-TR').format(display)}
      {suffix}
    </span>
  )
}

export function TiltCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3.5, -3.5]), {
    stiffness: 220,
    damping: 26,
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3.5, 3.5]), {
    stiffness: 220,
    damping: 26,
  })
  const glowX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), {
    stiffness: 200,
    damping: 28,
  })
  const glowY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), {
    stiffness: 200,
    damping: 28,
  })
  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(255, 252, 245, 0.55), transparent 72%)`

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  )
}

export function ScrollParallaxTicker({ items }: { items: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-18%'])
  const smoothX = useSpring(x, { stiffness: 120, damping: 28 })

  const repeated = [...items, ...items]

  return (
    <div
      ref={containerRef}
      aria-label="Teknik yetkinlik şeridi"
      className="relative overflow-hidden border-y border-rule bg-paper/75 py-4"
    >
      <motion.div
        style={{ x: smoothX }}
        className="flex w-max items-center gap-6 px-4 will-change-transform"
      >
        {repeated.map((label, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-6">
            <span className="font-mono text-xs font-medium tracking-wider text-ink-soft uppercase sm:text-[13px]">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta/65" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
