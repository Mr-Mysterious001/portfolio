import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { FaTrophy, FaCertificate, FaCode } from 'react-icons/fa';

const typeConfig = {
  award: { icon: FaTrophy, gradient: 'from-amber-500 to-yellow-500', glow: 'rgba(245,158,11,0.25)' },
  certification: { icon: FaCertificate, gradient: 'from-emerald-500 to-green-500', glow: 'rgba(34,197,94,0.25)' },
  hackathon: { icon: FaCode, gradient: 'from-violet-500 to-purple-500', glow: 'rgba(139,92,246,0.25)' },
};

export default function Achievements({ achievements, loading }) {
  if (loading || !achievements) return null;

  return (
    <section id="achievements" className="relative">
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #ec4899, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Achievements</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">Awards & <span className="gradient-text">Certifications</span></motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">Recognition and professional development</motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((ach, idx) => {
            const config = typeConfig[ach.type] || typeConfig.certification;
            const Icon = config.icon;
            return (
              <motion.div
                key={ach.id}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Background glow on hover */}
                <div className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" style={{ background: config.glow }} />

                <div className="relative glass-card p-8 h-full">
                  <div className={`w-13 h-13 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center mb-5 shadow-lg`} style={{ boxShadow: `0 8px 25px ${config.glow}`, width: '52px', height: '52px' }}>
                    <Icon className="text-white text-xl" />
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-muted)] font-bold">{ach.type}</span>
                  <h3 className="text-lg font-bold mt-1 mb-3 group-hover:text-[var(--color-accent-primary)] transition-colors leading-tight">{ach.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-4 leading-relaxed">{ach.description}</p>

                  <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] pt-3 border-t border-[var(--color-border)]">
                    <span className="font-medium">{ach.issuer}</span>
                    <span className="font-mono">{ach.date}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
