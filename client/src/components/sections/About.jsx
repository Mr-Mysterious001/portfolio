import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight } from '../../animations/variants';
import { FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaCode, FaUsers, FaBrain, FaRocket } from 'react-icons/fa';

export default function About({ profile, loading }) {
  if (loading || !profile) return null;

  return (
    <section id="about" className="relative">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      <div className="section">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">About</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">
            Get to <span className="gradient-text">Know Me</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">A brief overview of who I am and what I do</motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Text content (3 cols) */}
          <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-3 space-y-6">
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center"><FaRocket className="text-white text-sm" /></div>
                <h3 className="text-lg font-bold">Career Objective</h3>
              </div>
              <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">{profile.bio}</p>
            </div>

            {profile.summary && (
              <div className="glass-card p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center"><FaBrain className="text-white text-sm" /></div>
                  <h3 className="text-lg font-bold">Professional Summary</h3>
                </div>
                <p className="text-[var(--color-text-secondary)] leading-relaxed text-sm">{profile.summary}</p>
              </div>
            )}
          </motion.div>

          {/* Right: Quick info (2 cols) */}
          <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-2 space-y-4">
            {[
              { icon: FaMapMarkerAlt, label: 'Location', value: profile.location, gradient: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.2)' },
              { icon: FaBriefcase, label: 'Focus Area', value: profile.title, gradient: 'from-cyan-500 to-blue-500', glow: 'rgba(6,182,212,0.2)' },
              { icon: FaGraduationCap, label: 'Education', value: 'B.Tech CSE — NSEC', gradient: 'from-pink-500 to-rose-500', glow: 'rgba(236,72,153,0.2)' },
            ].map(({ icon: Icon, label, value, gradient, glow }) => (
              <motion.div key={label} className="glass-card p-6 flex items-center gap-5 group" whileHover={{ x: 10, scale: 1.02 }}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg transition-shadow duration-300`} style={{ boxShadow: `0 8px 25px ${glow}` }}>
                  <Icon className="text-white text-lg" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.15em] font-bold">{label}</p>
                  <p className="text-sm font-medium mt-0.5">{value}</p>
                </div>
              </motion.div>
            ))}

            {/* Highlights grid */}
            <div className="glass-card p-6">
              <h4 className="text-[10px] font-bold mb-4 text-[var(--color-text-muted)] uppercase tracking-[0.15em]">Core Strengths</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: FaBrain, label: 'ML/DS Expert', color: '#8b5cf6' },
                  { icon: FaCode, label: 'Open Source', color: '#06b6d4' },
                  { icon: FaRocket, label: 'NLP/GenAI', color: '#ec4899' },
                  { icon: FaUsers, label: 'Leadership', color: '#f59e0b' },
                ].map(({ icon: Icon, label, color }, i) => (
                  <motion.div key={label}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[var(--color-bg-glass)] border border-[var(--color-border)] group/item"
                    whileHover={{ scale: 1.05, borderColor: color + '44' }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Icon className="text-sm" style={{ color }} />
                    <span className="text-xs font-medium">{label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
