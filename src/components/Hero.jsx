import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Code2, Database, ShieldCheck } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export default function Hero() {
  const { scrollY } = useScroll()
  const visualY = useTransform(scrollY, [0, 700], [0, 80])
  const contentY = useTransform(scrollY, [0, 700], [0, 30])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <motion.div
        className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald/15 blur-[100px]"
        animate={{ x: [0, 60, 0], y: [0, 35, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-mint/10 blur-[110px]"
        animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-14 px-5 py-16 md:px-8 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div style={{ y: contentY }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Available for meaningful software work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-6 max-w-4xl font-display text-[clamp(3.6rem,8vw,7.8rem)] leading-[0.84] tracking-[-0.055em]"
          >
            Maha
            <span className="block italic text-mint">Khan.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl"
          >
            {portfolio.title}, building secure, database-driven web applications with ASP.NET Core and React.js.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#projects" className="button">
              View my work
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="button button-secondary">
              Contact me
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: visualY }} className="relative mx-auto w-full max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-5 md:p-7"
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
              </div>
              <span className="text-xs uppercase tracking-[0.24em] text-white/35">Developer profile</span>
            </div>
            <div className="grid place-items-center py-5">
              <div className="relative grid h-48 w-48 place-items-center rounded-full border border-mint/20 bg-mint/[0.07] md:h-56 md:w-56">
                <div className="absolute inset-4 rounded-full border border-dashed border-mint/25 animate-[spin_22s_linear_infinite]" />
                <span className="font-display text-6xl italic text-mint md:text-7xl">MK</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                [Code2, 'React'],
                [Database, 'SQL'],
                [ShieldCheck, 'JWT'],
              ].map(([Icon, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
                  <Icon className="mx-auto text-mint" size={18} />
                  <span className="mt-2 block text-xs text-white/55">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="absolute -bottom-6 -left-4 rounded-2xl border border-white/10 bg-ink/90 px-4 py-3 text-xs text-white/55 shadow-2xl backdrop-blur-xl md:-left-10">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-mint" />
            ASP.NET Core 8 + React.js
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/40 md:flex">
        Scroll to explore
        <ArrowDown size={16} className="animate-bounce text-mint" />
      </a>
    </section>
  )
}
