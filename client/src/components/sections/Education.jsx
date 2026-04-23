import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { FaGraduationCap } from 'react-icons/fa';

export default function Education({ education, loading }) {
  if (loading || !education) return null;

  return (
    <section id="education" className="relative">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Education</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">Academic <span className="gradient-text">Journey</span></motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">My educational background and academic achievements</motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline gradient line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px]" style={{ background: 'linear-gradient(to bottom, #8b5cf6, #06b6d4, #ec4899, transparent)' }} />

          <div className="space-y-14">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                className={`relative flex items-start gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
              >
                {/* Node with glow */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center relative"
                    style={{ boxShadow: '0 0 30px rgba(139,92,246,0.3)' }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                  >
                    <FaGraduationCap className="text-white text-lg" />
                  </motion.div>
                </div>

                {/* Card */}
                <div className={`ml-20 md:ml-0 md:w-[calc(50%-2.5rem)] ${index % 2 === 0 ? 'md:pr-10' : 'md:pl-10'}`}>
                  <motion.div className="glass-card p-8 group" whileHover={{ scale: 1.03, y: -5 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1.5 text-xs font-mono font-bold rounded-lg bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] border border-[var(--color-accent-primary)]/20">
                        {edu.start_year} — {edu.end_year}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-1 group-hover:text-[var(--color-accent-primary)] transition-colors">{edu.institution}</h3>
                    <p className="text-[var(--color-accent-secondary)] text-sm font-semibold mb-1">
                      {edu.degree} {edu.field && `— ${edu.field}`}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="px-3 py-1 rounded-lg bg-[var(--color-bg-tertiary)] text-xs font-mono font-bold text-[var(--color-text-primary)]">
                        {edu.grade}
                      </div>
                    </div>

                    {/* Bottom accent */}
                    <div className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ background: 'linear-gradient(90deg, transparent, #8b5cf6, #06b6d4, transparent)' }} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
