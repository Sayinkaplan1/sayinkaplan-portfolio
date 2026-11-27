import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  FolderPlus,
  Globe,
  Layers,
  Mail,
  MapPin,
} from 'lucide-react'
import { PROFILE } from './data/profile'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from './data/projects'
import { AtlasPreviewIllustration } from './components/AtlasPreviewIllustration'
import { ProjectArchitectureModal } from './components/ProjectArchitectureModal'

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
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Tümü')
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Tümü') return PROJECTS
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory))
  }, [selectedCategory])

  const featuredProject = PROJECTS[0]
  const featuredLink = resolveProjectUrl(featuredProject)

  return (
    <div className="min-h-dvh text-ink">
      {/* Top Editorial Navigation */}
      <header className="sticky top-0 z-30 border-b border-rule bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#ust" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-ink bg-ink font-mono text-xs font-semibold text-paper transition-transform group-hover:-translate-y-0.5">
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

          <nav aria-label="Ana gezinme" className="flex items-center gap-1 sm:gap-2">
            {[
              { href: '#projeler', label: 'Projelerim' },
              { href: '#yetenekler', label: 'Teknolojiler' },
              { href: '#hakkinda', label: 'Hakkında' },
              { href: '#iletisim', label: 'İletişim' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-stone hover:text-ink sm:px-3 sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="ust" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="border-b border-rule py-14 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-8"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-sage" />
                <span>{PROFILE.role}</span>
                <span className="text-rule-strong">•</span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {PROFILE.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projeler"
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
                >
                  Projelerimi İncele
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href={featuredLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
                >
                  Afet Stok Atlası&apos;nı Aç
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Right Editorial Index Box */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="rounded-2xl border border-rule bg-paper p-5 lg:col-span-4"
            >
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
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
            </motion.aside>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projeler" className="border-b border-rule py-14 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
                01 / PROJELERİM
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Seçili Çalışmalar
              </h2>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Proje kategorileri">
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule bg-paper text-ink-soft hover:bg-stone hover:text-ink'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 space-y-8">
            {filteredProjects.map((project) => {
              const { url, isLocalPreview } = resolveProjectUrl(project)
              return (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-2xl border border-rule bg-paper shadow-[0_1px_0_rgba(27,26,23,0.04)]"
                >
                  {/* Card Top Meta Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-stone/45 px-5 py-3 sm:px-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-terracotta">
                        PROJE {project.index}
                      </span>
                      <span className="text-rule-strong">/</span>
                      <span className="font-mono text-xs text-ink-soft">
                        {project.categories.join(' • ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-sage">
                        <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                        {project.status}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">{project.year}</span>
                    </div>
                  </div>

                  {/* Card Main Content */}
                  <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:items-start">
                    {/* Left Visual Preview & Metrics */}
                    <div className="space-y-4 lg:col-span-6">
                      <AtlasPreviewIllustration />

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-rule bg-canvas/70 px-3 py-2.5"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                              {metric.label}
                            </p>
                            <p className="mt-1 font-mono text-sm font-semibold text-ink">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Narrative & Actions */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-ink-muted">
                          {project.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                          {project.summary}
                        </p>

                        {/* Feature highlights */}
                        <ul className="mt-5 space-y-2.5">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-soft sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech stack pills */}
                        <div className="mt-6 flex flex-wrap gap-1.5">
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

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule pt-5">
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
                        >
                          <Globe className="h-4 w-4" />
                          {isLocalPreview ? 'Yerel Demoyu Aç (5173)' : 'Canlı Uygulamayı Aç'}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setInspectProject(project)}
                          className="inline-flex items-center gap-2 rounded-lg border border-rule-strong bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
                        >
                          <Layers className="h-4 w-4" />
                          Sistem Mimarisi
                        </button>

                        <span className="font-mono text-[11px] text-ink-muted sm:ml-auto">
                          {project.productionUrl.replace('https://', '')}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}

            {/* Next Project Slot */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-rule-strong bg-paper/55 px-6 py-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule bg-paper text-ink-muted">
                  <FolderPlus className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    PROJE 02 // SIRADAKİ ÇALIŞMA
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">
                    Yeni projeler geliştirildikçe bu katalogda yerini alacak
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Her proje kendi alt alan adıyla (ör. <code className="font-mono">proje.sayinkaplan.com</code>) canlı demosu ve mimari özetiyle eklenir.
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-muted">
                Yakında
              </span>
            </div>
          </div>
        </section>

        {/* Technical Stack Section */}
        <section id="yetenekler" className="border-b border-rule py-14 sm:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
            02 / TEKNOLOJİ YIĞINI
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Kullandığım Araçlar ve Mimariler
          </h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {PROFILE.skills.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-rule bg-paper p-6"
              >
                <h3 className="font-serif text-xl font-semibold text-ink">{group.group}</h3>
                <p className="mt-1 text-xs text-ink-muted">{group.subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About & Contact Section */}
        <section id="hakkinda" className="py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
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
            </div>

            <div
              id="iletisim"
              className="rounded-2xl border border-rule bg-paper p-6 lg:col-span-5"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
                İLETİŞİM & BAĞLANTILAR
              </p>
              <p className="mt-2 text-sm text-ink-soft">{PROFILE.availability}</p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="flex items-center justify-between rounded-xl border border-rule bg-canvas/70 px-4 py-3 text-sm text-ink transition-colors hover:bg-stone"
                >
                  <span className="inline-flex items-center gap-2.5 font-medium">
                    <Mail className="h-4 w-4 text-ink-muted" />
                    {PROFILE.links.email}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                </a>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-rule bg-canvas/70 px-4 py-3 text-sm text-ink transition-colors hover:bg-stone"
                >
                  <span className="inline-flex items-center gap-2.5 font-medium">
                    <svg className="h-4 w-4 text-ink-muted" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
                  className="flex items-center justify-between rounded-xl border border-rule bg-canvas/70 px-4 py-3 text-sm text-ink transition-colors hover:bg-stone"
                >
                  <span className="inline-flex items-center gap-2.5 font-medium">
                    <svg className="h-4 w-4 text-ink-muted" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                    LinkedIn Profili
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-rule bg-paper/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.fullName} — {PROFILE.domain}
          </p>
          <p className="font-mono text-[11px]">
            React + TypeScript • Cloudflare Pages & SQL Server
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
  )
}

export default App
