import { motion } from 'framer-motion'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Timeline() {
  return (
    <section id="experience" className="section-shell bg-white/[0.018]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Experience & education"
          title="A focused path into full-stack development."
          description="Professional experience and formal education as listed in my CV."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <BriefcaseBusiness className="text-mint" size={20} />
              <h3 className="font-display text-2xl">Professional experience</h3>
            </div>
            {portfolio.experience.map((item) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="timeline-card"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-mint/70">{item.period}</p>
                <h4 className="mt-4 font-display text-2xl">{item.role}</h4>
                <p className="mt-2 text-sm text-white/45">{item.organization}</p>
                <ul className="mt-6 grid gap-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/55">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <div>
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="text-mint" size={20} />
              <h3 className="font-display text-2xl">Education</h3>
            </div>
            {portfolio.education.map((item) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="timeline-card"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-mint/70">{item.period}</p>
                <h4 className="mt-4 font-display text-2xl">{item.degree}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/45">{item.organization}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
