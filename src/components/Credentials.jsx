import { motion } from 'framer-motion'
import { Award, Languages, Milestone } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Credentials() {
  const items = [
    {
      icon: Milestone,
      label: 'Current role',
      value: 'Junior .NET Full-Stack Developer',
      detail: 'Astrik · September 2026 – Present',
    },
    {
      icon: Award,
      label: 'Education',
      value: 'BS Computer Science',
      detail: 'KIET · 2022–2026',
    },
    {
      icon: Languages,
      label: 'Languages',
      value: portfolio.languages.map((language) => `${language.name} — ${language.level}`).join(' · '),
      detail: 'As listed in the CV',
    },
  ]

  return (
    <section id="credentials" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Credentials & milestones"
          title="Verified facts, clearly presented."
          description="The education, professional role, and language details documented in my CV."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map(({ icon: Icon, label, value, detail }, index) => (
            <motion.article
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="credential-card"
            >
              <Icon size={22} className="text-mint" />
              <p className="mt-8 text-xs uppercase tracking-[0.22em] text-white/35">{label}</p>
              <h3 className="mt-3 font-display text-2xl">{value}</h3>
              <p className="mt-3 text-sm text-white/45">{detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
