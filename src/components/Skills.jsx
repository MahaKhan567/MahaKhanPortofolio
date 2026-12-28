import { motion } from 'framer-motion'
import { Braces, Code2, Database, Layers3, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const icons = [Braces, Code2, Layers3, Database, ShieldCheck, Sparkles, Wrench]

export default function Skills() {
  return (
    <section id="skills" className="section-shell bg-white/[0.018]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Skills & expertise"
          title="A full-stack toolkit for practical products."
          description="The technologies and practices documented in my CV—organized by the role each one plays."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.skills.map((category, index) => {
            const Icon = icons[index]
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -5 }}
                className="skill-card"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-mint/10 text-mint">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs text-white/25">0{index + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-xl">{category.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
