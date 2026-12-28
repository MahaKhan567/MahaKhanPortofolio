import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, Workflow } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const strengths = [
  {
    icon: Workflow,
    title: 'End-to-end delivery',
    text: 'REST APIs, React interfaces, and database workflows connected as one complete system.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure foundations',
    text: 'JWT, claims, role-based authorization, validation, and repository-based architecture.',
  },
  {
    icon: GraduationCap,
    title: 'Computer Science graduate',
    text: 'BSCS from KIET, with hands-on experience gained through internship work and projects.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="About me"
          title="Engineering useful systems with clarity."
          description="A practical full-stack approach grounded in clean architecture, secure access, and dependable data."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass-panel rounded-[2rem] p-8 md:p-10">
              <div className="flex items-center gap-5">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-mint/30 bg-mint/10 font-display text-3xl text-mint">
                  MK
                </div>
                <div>
                  <p className="font-display text-2xl">{portfolio.name}</p>
                  <p className="mt-1 text-sm text-white/45">{portfolio.title}</p>
                </div>
              </div>
              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-xs uppercase tracking-[0.24em] text-mint/70">Education</p>
                <p className="mt-4 font-display text-xl">BS Computer Science</p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Karachi Institute of Economics and Technology · 2022–2026
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-display text-3xl leading-snug text-white/90 md:text-4xl">{portfolio.about}</p>
            <div className="mt-10 grid gap-4">
              {strengths.map(({ icon: Icon, title, text }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-mint/20 hover:bg-mint/[0.035]"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint/10 text-mint">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
