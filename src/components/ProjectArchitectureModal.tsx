import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Database, Layers, Server, X } from 'lucide-react'
import type { ProjectItem } from '../data/projects'

interface ProjectArchitectureModalProps {
  project: ProjectItem | null
  activeUrl: string
  onClose: () => void
}

const LAYER_ICONS = [Layers, Server, Database]

export function ProjectArchitectureModal({
  project,
  activeUrl,
  onClose,
}: ProjectArchitectureModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-rule bg-paper shadow-2xl sm:rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-paper/95 px-6 py-4 backdrop-blur-xs">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  PROJE {project.index} // SİSTEM MİMARİSİ
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="rounded-lg border border-rule p-2 text-ink-soft transition-colors hover:bg-stone hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 px-6 py-6">
              <p className="text-sm leading-relaxed text-ink-soft">{project.summary}</p>

              {/* 3-Tier Architecture Stack */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Katmanlı Mimari Akışı
                </h4>
                <div className="space-y-3">
                  {project.architecture.map((item, idx) => {
                    const Icon = LAYER_ICONS[idx % LAYER_ICONS.length]
                    return (
                      <div
                        key={item.layer}
                        className="rounded-xl border border-rule bg-canvas/60 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-rule bg-paper text-ink">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-sm font-semibold text-ink">{item.layer}</span>
                          </div>
                          <span className="rounded-md bg-stone px-2 py-0.5 font-mono text-[11px] text-ink-soft">
                            {item.platform}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                          {item.details}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Kullanılan Teknolojiler
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-rule px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-stone hover:text-ink"
                >
                  Kapat
                </button>
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
                >
                  {project.ctaLabel ?? 'Uygulamayı Aç'}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
