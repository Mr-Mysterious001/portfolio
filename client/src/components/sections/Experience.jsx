import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { FaBriefcase } from 'react-icons/fa';

export default function Experience({ experience, loading }) {
  if (loading || !experience) return null;

  return (
    <section id="experience" className="relative">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Experience</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">Leadership & <span className="gradient-text">Experience</span></motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">Roles where I've made an impact</motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline line with gradient */}
          <div className="absolute left-7 md:left-9 top-0 bottom-0 w-[2px]" style={{ background: 'linear-gradient(to bottom, #8b5cf6, #06b6d4, transparent)' }} />

          <div className="space-y-10">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                className="relative pl-20 md:pl-24"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
              >
                {/* Timeline node with glow */}
                <div className="absolute left-7 md:left-9 -translate-x-1/2">
                  <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center shadow-lg relative" style={{ boxShadow: '0 0 25px rgba(139,92,246,0.3)' }}>
                    <FaBriefcase className="text-white text-sm" />
                  </div>
                </div>

                <motion.div className="glass-card p-8 group" whileHover={{ x: 10, scale: 1.01 }}>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1.5 text-xs font-mono font-bold rounded-lg bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] border border-[var(--color-accent-primary)]/20">
                      {exp.start_date} — {exp.end_date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-1 group-hover:text-[var(--color-accent-primary)] transition-colors">{exp.title}</h3>
                  <p className="text-[var(--color-accent-secondary)] text-sm font-semibold mb-3">{exp.organization}</p>
                  <p className="text-[var(--color-text-secondary)] text-sm mb-4 leading-relaxed">{exp.description}</p>

                  <ul className="space-y-2">
                    {(exp.highlights || []).map((h, i) => (
                      <motion.li
                        key={i}
                        className="text-sm text-[var(--color-text-muted)] flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.08 }}
                      >
                        <span className="text-[var(--color-accent-primary)] mt-0.5 font-bold">▹</span>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
