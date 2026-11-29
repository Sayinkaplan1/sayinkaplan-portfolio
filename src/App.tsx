import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  FolderPlus,
  Mail,
  MapPin,
} from 'lucide-react'
import { PROFILE } from './data/profile'
import { PROJECTS, type ProjectItem } from './data/projects'
import { ProjectArchitectureModal } from './components/ProjectArchitectureModal'
import { SmoothScrollProvider } from './components/SmoothScrollProvider'
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  MaskedReveal,
  ScrollParallaxTicker,
  ScrollReveal,
  TiltCard,
} from './components/MotionPrimitives'
import { ScrollytellingShowcase } from './components/ScrollytellingStage'

const NAV_ITEMS = [
  { id: 'projeler', href: '#projeler', label: 'Uygulamalarım' },
  { id: 'yetenekler', href: '#yetenekler', label: 'Teknolojiler' },
  { id: 'hakkinda', href: '#hakkinda', label: 'Hakkında' },
  { id: 'iletisim', href: '#iletisim', label: 'İletişim' },
]

function resolveProjectUrl(project: ProjectItem): { url: string; isLocalPreview: boolean } {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    if ((host === 'localhost' || host === '127.0.0.1') && project.localDevUrl) {
      return { url: project.localDevUrl, isLocalPreview: true }
    }
  }
  return { url: project.productionUrl, isLocalPreview: false }
}

export function App() {
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null)
  const [activeSection, setActiveSection] = useState<string>('projeler')
  const [scrolledHeader, setScrolledHeader] = useState(false)

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroTextY = useSpring(useTransform(heroProgress, [0, 1], [0, -56]), {
    stiffness: 160,
    damping: 26,
  })
  const heroAsideY = useSpring(useTransform(heroProgress, [0, 1], [0, -24]), {
    stiffness: 160,
    damping: 26,
  })
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.28])
  const scrollCueOpacity = useTransform(heroProgress, [0, 0.25], [1, 0])

  useEffect(() => {
    const onScroll = () => {
      setScrolledHeader(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px' },
    )

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  const featuredProject = PROJECTS[0]
  const featuredLink = resolveProjectUrl(featuredProject)
  const additionalProjects = PROJECTS.slice(1)

  const tickerItems = [
    'React 19 & TypeScript',
    'Alışveriş Listem · PWA',
    'Cloudflare Workers & WebSocket',
    'Electron & Python',
    'Three.js 3D Harita',
    'ASP.NET Core 9 Web API',
    'Microsoft SQL Server 2025',
    'Windows Dinamik Ada',
    'Afet Stok Atlası',
  ]

  return (
    <SmoothScrollProvider>
      <div className="min-h-dvh text-ink">
        {/* Floating Adaptive Header */}
        <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
          <div
            className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
              scrolledHeader
                ? 'border-rule-strong/80 bg-paper/90 py-2.5 shadow-[0_12px_30px_-20px_rgba(27,26,23,0.35)] backdrop-blur-md'
                : 'border-transparent bg-transparent py-3'
            }`}
          >
            <a href="#ust" className="group flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink bg-ink font-mono text-xs font-semibold text-paper transition-transform duration-300 group-hover:-translate-y-0.5">
                {PROFILE.monogram}
              </span>
              <div className="leading-tight">
                <span className="block font-mono text-xs font-semibold tracking-tight text-ink">
                  {PROFILE.domain}
                </span>
                <span className="hidden text-[11px] text-ink-muted sm:block">
                  {PROFILE.fullName}
                </span>
              </div>
            </a>

            <nav aria-label="Ana gezinme" className="flex items-center gap-0.5 sm:gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id && scrolledHeader
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                      isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-stone"
                      />
                    )}
                    {item.label}
                  </a>
                )
              })}
            </nav>
          </div>
        </header>

        <main id="ust">
          {/* Scroll-Linked Parallax Hero */}
          <section
            ref={heroRef}
            className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <motion.div
                style={{ y: heroTextY, opacity: heroOpacity }}
                className="lg:col-span-8 will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  className="inline-flex flex-wrap items-center gap-2 rounded-full border border-rule bg-paper px-3.5 py-1 font-mono text-[11px] text-ink-soft"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                  </span>
                  <span>{PROFILE.role}</span>
                  <span className="text-rule-strong">•</span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </span>
                </motion.div>

                <h1 className="mt-7 font-serif text-4xl leading-[1.09] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
                  <MaskedReveal delay={0.05}>Modern web ve masaüstü</MaskedReveal>
                  <MaskedReveal delay={0.14}>yazılım uygulamaları</MaskedReveal>
                  <MaskedReveal delay={0.23}>
                    <span className="italic text-terracotta">geliştiriyorum.</span>
                  </MaskedReveal>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.34, ease: EASE_OUT_EXPO }}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
                >
                  {PROFILE.subheadline}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.44, ease: EASE_OUT_EXPO }}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <a
                    href="#projeler"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/85"
                  >
                    Etkileşimli Vitrini Keşfet
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href={featuredLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-rule-strong bg-paper px-5 py-3 text-sm font-medium text-ink transition-transform duration-200 hover:-translate-y-0.5 hover:bg-stone"
                  >
                    Afet Stok Atlası&apos;nı Aç
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.div>
              </motion.div>

              {/* Right Counter-Parallax Editorial Pillar Card */}
              <motion.aside
                style={{ y: heroAsideY }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="group lg:col-span-4 will-change-transform"
              >
                <TiltCard className="rounded-2xl border border-rule bg-paper p-5 shadow-[0_14px_34px_-24px_rgba(27,26,23,0.3)]">
                  <div className="flex items-center justify-between border-b border-rule pb-3">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                      Çalışma Odağı
                    </span>
                    <span className="font-mono text-[11px] text-sage">2026</span>
                  </div>
                  <dl className="mt-4 space-y-4">
                    {PROFILE.pillars.map((pillar) => (
                      <div key={pillar.index} className="grid grid-cols-[28px_1fr] gap-2">
                        <dt className="font-mono text-xs font-semibold text-terracotta">
                          {pillar.index}
                        </dt>
                        <dd>
                          <p className="text-sm font-semibold text-ink">{pillar.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                            {pillar.summary}
                          </p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </TiltCard>
              </motion.aside>
            </div>

            {/* Live Count-Up Telemetry Strip */}
            <ScrollReveal delay={0.12} className="mt-14">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Harita Kapsamı', to: 81, suffix: ' İl' },
                  { label: 'Aktif Depo Ağı', to: 167, suffix: ' Depo' },
                  { label: 'Canlı SQL Kaydı', to: 1002, suffix: ' Satır' },
                  { label: 'Bulut Katmanı', to: 3, suffix: ' Servis' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-rule bg-paper/85 px-4 py-4"
                  >
                    <p className="font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                      <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Subtle Scroll Down Indicator */}
            <motion.div
              style={{ opacity: scrollCueOpacity }}
              className="mt-10 flex items-center gap-2 font-mono text-[11px] text-ink-muted"
            >
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-terracotta" />
              </motion.span>
              <span>Aşağı kaydırdıkça proje sahneleri canlanır</span>
            </motion.div>
          </section>

          {/* Scroll-Linked Parallax Tech Ticker */}
          <ScrollParallaxTicker items={tickerItems} />

          {/* Chapter 01: Interactive Scrollytelling Project Showcase */}
          <section
            id="projeler"
            className="mx-auto max-w-6xl border-b border-rule px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
          >
            <ScrollReveal>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-widest text-terracotta uppercase">
                    01 / ETKİLEŞİMLİ PROJE VİTRİNİ
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    {featuredProject.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                    {featuredProject.summary}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 font-mono text-[11px] font-medium text-sage">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                  {featuredProject.status} · {featuredProject.year}
                </span>
              </div>
            </ScrollReveal>

            <ScrollytellingShowcase
              project={featuredProject}
              liveUrl={featuredLink.url}
              isLocalPreview={featuredLink.isLocalPreview}
              onOpenArchitecture={() => setInspectProject(featuredProject)}
            />

            {/* Additional Projects (Uygulamalarım) */}
            {additionalProjects.length > 0 && (
              <div id="uygulamalarim" className="mt-12">
                <ScrollReveal>
                  <div className="mb-5 flex items-baseline justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-widest text-terracotta uppercase">
                        UYGULAMALARIM
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-ink">
                        Canlı Web, Masaüstü ve Mobil Uygulamalar
                      </h3>
                    </div>
                  </div>
                </ScrollReveal>
                <div className="grid gap-5">
                  {additionalProjects.map((project, idx) => {
                    const projectHref = project.repoUrl ?? resolveProjectUrl(project).url
                    const isGithubRepo = Boolean(project.repoUrl)
                    return (
                      <ScrollReveal key={project.id} delay={0.06 * (idx + 1)} className="group">
                        <TiltCard className="rounded-2xl border border-rule bg-paper p-6 shadow-[0_14px_34px_-26px_rgba(27,26,23,0.32)] transition-colors duration-300 hover:border-rule-strong sm:p-7">
                          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="max-w-2xl">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="font-mono text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                                  PROJE {project.index} // {project.kindLabel ?? 'AÇIK KAYNAK'}
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-sage">
                                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                                  {project.status} · {project.year}
                                </span>
                              </div>

                              <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                                {project.title}
                              </h3>
                              <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
                                {project.subtitle}
                              </p>
                              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                                {project.summary}
                              </p>

                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {project.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-stretch">
                              <a
                                href={projectHref}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink/85"
                              >
                                {isGithubRepo && (
                                  <svg
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                  >
                                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                                  </svg>
                                )}
                                {project.ctaLabel ?? (isGithubRepo ? 'GitHub Reposunu Aç' : 'Uygulamayı Aç')}
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                              <button
                                type="button"
                                onClick={() => setInspectProject(project)}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rule-strong bg-canvas/75 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-stone"
                              >
                                Mimariyi İncele
                              </button>
                            </div>
                          </div>
                        </TiltCard>
                      </ScrollReveal>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Upcoming Project Slot */}
            <ScrollReveal delay={0.08} className="mt-6">
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-rule-strong bg-paper/60 px-6 py-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule bg-paper text-ink-muted">
                    <FolderPlus className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                      PROJE 0{PROJECTS.length + 1} // SIRADAKİ ÇALIŞMA
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      Yeni projeler geliştirildikçe bu katalogda yerini alacak
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Her proje kendi alt alan adı (ör.{' '}
                      <code className="font-mono">proje.sayinkaplan.com</code>) veya açık kaynak
                      GitHub deposuyla eklenir.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-muted">
                  Yakında
                </span>
              </div>
            </ScrollReveal>
          </section>

          {/* Chapter 02: Interactive Tilt Technology Stack */}
          <section
            id="yetenekler"
            className="mx-auto max-w-6xl border-b border-rule px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
          >
            <ScrollReveal>
              <p className="font-mono text-xs font-semibold tracking-widest text-terracotta uppercase">
                02 / TEKNOLOJİ YIĞINI
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Kullandığım Araçlar ve Mimariler
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {PROFILE.skills.map((group, index) => (
                <ScrollReveal key={group.group} delay={index * 0.1} className="group">
                  <TiltCard className="h-full rounded-2xl border border-rule bg-paper p-6 transition-colors duration-300 hover:border-rule-strong">
                    <span className="font-mono text-[11px] font-semibold text-terracotta">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                      {group.group}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{group.subtitle}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-ink hover:bg-paper"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* Chapter 03: About & Interactive Contact */}
          <section
            id="hakkinda"
            className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <ScrollReveal className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-widest text-terracotta uppercase">
                  03 / HAKKINDA
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {PROFILE.fullName}
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                  {PROFILE.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.12} className="group lg:col-span-5">
                <TiltCard className="rounded-2xl border border-rule bg-paper p-6">
                  <div id="iletisim">
                    <p className="font-mono text-xs font-semibold tracking-widest text-ink-muted uppercase">
                      İLETİŞİM &amp; BAĞLANTILAR
                    </p>
                    <p className="mt-2 text-sm text-ink-soft">{PROFILE.availability}</p>

                    <div className="mt-5 space-y-2.5">
                      <a
                        href={`mailto:${PROFILE.links.email}`}
                        className="flex items-center justify-between rounded-xl border border-rule bg-canvas/75 px-4 py-3 text-sm text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-rule-strong hover:bg-stone"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium">
                          <Mail className="h-4 w-4 text-ink-muted" />
                          <span className="truncate">{PROFILE.links.email}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" />
                      </a>

                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-rule bg-canvas/75 px-4 py-3 text-sm text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-rule-strong hover:bg-stone"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium">
                          <svg
                            className="h-4 w-4 text-ink-muted"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                          </svg>
                          GitHub Profili
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                      </a>

                      <a
                        href={PROFILE.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-rule bg-canvas/75 px-4 py-3 text-sm text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-rule-strong hover:bg-stone"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium">
                          <svg
                            className="h-4 w-4 text-ink-muted"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                          </svg>
                          LinkedIn Profili
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-rule bg-paper/75">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="font-mono">
              © {new Date().getFullYear()} {PROFILE.fullName} — {PROFILE.domain}
            </p>
            <p className="font-mono text-[11px]">
              React + TypeScript · Lenis &amp; Framer Motion · Cloudflare Pages
            </p>
          </div>
        </footer>

        {/* Architecture Modal */}
        <ProjectArchitectureModal
          project={inspectProject}
          activeUrl={inspectProject ? resolveProjectUrl(inspectProject).url : '#'}
          onClose={() => setInspectProject(null)}
        />
      </div>
    </SmoothScrollProvider>
  )
}

export default App
