import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Layers3, Smartphone, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

function ProjectVisual({ project }) {
  if (project.images.length === 0) {
    return (
      <div className="relative grid h-full min-h-[19rem] place-items-center overflow-hidden bg-[#101512]">
        <div className="absolute inset-0 opacity-30 phone-grid" />
        <div className="relative h-[17rem] w-[8.5rem] rounded-[2rem] border-2 border-mint/35 bg-ink p-2 shadow-2xl">
          <div className="h-full rounded-[1.35rem] border border-white/10 bg-[#151d18] p-4">
            <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
            <p className="mt-10 text-center font-display text-xl text-mint">SmartSwap</p>
            <p className="mt-3 text-center text-[10px] leading-relaxed text-white/45">
              Peer learning through subject-based matching
            </p>
            <div className="mt-8 grid gap-2">
              <span className="rounded-lg bg-mint/10 px-3 py-2 text-[9px] text-mint">Create profile</span>
              <span className="rounded-lg border border-white/10 px-3 py-2 text-[9px] text-white/45">Find a learner</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.id === 'smartswap') {
    return (
      <div className="relative grid h-full min-h-[19rem] place-items-center overflow-hidden bg-[#101512]">
        <div className="absolute inset-0 opacity-30 phone-grid" />
        <div className="relative aspect-[9/20] h-[17rem] overflow-hidden rounded-[2rem] border-2 border-mint/35 bg-ink p-1.5 shadow-2xl">
          <img
            src={project.images[0].src}
            alt={project.images[0].alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-[1.55rem] bg-white object-cover"
          />
        </div>
      </div>
    )
  }

  return (
    <img
      src={project.images[0].src}
      alt={project.images[0].alt}
      loading="lazy"
      decoding="async"
      className="h-full min-h-[19rem] w-full bg-[#f4f3ef] object-contain p-2 transition-transform duration-700 group-hover:scale-[1.015]"
    />
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!selected) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="projects" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Featured projects"
          title="Systems built to handle real workflows."
          description="Verified project work from my CV, presented with the actual screenshots available in the project assets."
        />

        <div className="mt-16 grid gap-6">
          {portfolio.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className={`group grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] ${
                index % 2 === 0 ? 'lg:grid-cols-[1.15fr_.85fr]' : 'lg:grid-cols-[.85fr_1.15fr]'
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <ProjectVisual project={project} />
              </div>
              <div className="flex flex-col justify-between p-7 md:p-10">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.25em] text-mint/60">{project.number}</span>
                    {project.images.length > 0 ? (
                      <Layers3 size={18} className="text-white/25" />
                    ) : (
                      <Smartphone size={18} className="text-white/25" />
                    )}
                  </div>
                  <h3 className="mt-8 font-display text-3xl md:text-4xl">{project.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-mint/70">{project.subtitle}</p>
                  <p className="mt-6 leading-relaxed text-white/55">{project.summary}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="skill-chip">{item}</span>
                    ))}
                  </div>
                </div>
                <button type="button" onClick={() => setSelected(project)} className="mt-10 flex items-center gap-2 text-sm font-medium text-mint">
                  View project details
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null)
            }}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="relative my-8 w-full max-w-6xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0d110f] shadow-2xl lg:overflow-hidden"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                className="fixed right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink/80 text-white backdrop-blur-xl"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
              <div className="grid lg:h-[calc(100vh-2rem)] lg:grid-cols-[.78fr_1.22fr]">
                <div className="p-7 md:p-10 lg:overflow-y-auto">
                  <p className="eyebrow">{selected.number} / Project detail</p>
                  <h2 id="project-dialog-title" className="mt-5 font-display text-4xl md:text-5xl">{selected.title}</h2>
                  <p className="mt-3 text-sm uppercase tracking-[0.16em] text-mint/70">{selected.subtitle}</p>
                  <p className="mt-7 leading-relaxed text-white/55">{selected.description}</p>
                  <div className="mt-8 grid gap-3">
                    {selected.features.map((feature) => (
                      <div key={feature} className="flex gap-3 text-sm text-white/65">
                        <Check size={16} className="mt-0.5 shrink-0 text-mint" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {selected.stack.map((item) => (
                      <span key={item} className="skill-chip">{item}</span>
                    ))}
                  </div>
                </div>
                <div
                  className={`grid content-start gap-3 bg-white/[0.025] p-4 md:p-6 lg:overflow-y-auto ${
                    selected.id === 'smartswap'
                      ? 'grid-cols-3 sm:grid-cols-4 xl:grid-cols-5'
                      : 'grid-cols-1'
                  }`}
                >
                  {selected.images.length > 0 ? (
                    selected.images.map((image) => (
                      <img
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className={`w-full rounded-xl border border-white/10 bg-white ${
                          selected.id === 'smartswap'
                            ? 'aspect-[9/20] object-cover'
                            : 'aspect-[16/9] object-contain p-1'
                        }`}
                      />
                    ))
                  ) : (
                    <div className="grid min-h-[24rem] place-items-center rounded-xl border border-white/10 bg-[#111712] p-8 text-center">
                      <div>
                        <Smartphone size={42} className="mx-auto text-mint" />
                        <p className="mt-5 font-display text-2xl">SmartSwap</p>
                        <p className="mt-3 text-sm text-white/45">
                          The CV documents this Android project; no project screenshot was included in the available assets.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
