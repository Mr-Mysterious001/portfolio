import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

export default function Projects({ projects, loading }) {
  const [selected, setSelected] = useState(null);
  if (loading || !projects) return null;

  return (
    <section id="projects" className="relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Projects</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">Featured <span className="gradient-text">Work</span></motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">Projects showcasing ML, data science, and software engineering</motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="group cursor-pointer relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelected(project)}
            >
              {/* Glow behind card on hover */}
              <div className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1))' }} />

              <div className="relative glass-card p-8 h-full">
                {/* Top row: status + links */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg ${project.status === 'ongoing' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                    {project.status === 'ongoing' ? '⚡ In Progress' : '✓ Completed'}
                  </span>
                  <div className="flex gap-3">
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        className="w-8 h-8 rounded-lg bg-[var(--color-bg-tertiary)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary)]/10 transition-all">
                        <FaGithub size={16} />
                      </a>
                    )}
                    {project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                        className="w-8 h-8 rounded-lg bg-[var(--color-bg-tertiary)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-accent-secondary)] hover:bg-[var(--color-accent-secondary)]/10 transition-all">
                        <FaExternalLinkAlt size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--color-accent-primary)] transition-colors duration-300">{project.title}</h3>

                {/* Description */}
                <p className="text-[var(--color-text-secondary)] text-sm mb-5 line-clamp-3 leading-relaxed">{project.description}</p>

                {/* Metrics badge */}
                {project.metrics && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-accent-secondary)]/5 border border-[var(--color-accent-secondary)]/15 mb-4">
                    <span className="text-[var(--color-accent-secondary)] text-xs font-mono font-bold">📊 {project.metrics}</span>
                  </div>
                )}

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {(project.tech_stack || []).slice(0, 5).map(tech => (
                    <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)] font-mono">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ background: 'linear-gradient(90deg, transparent, #8b5cf6, #06b6d4, transparent)' }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setSelected(null)} />
              <motion.div className="relative glass-card p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto" initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} style={{ boxShadow: '0 0 80px rgba(139,92,246,0.15)' }}>
                <div className="flex justify-between items-start mb-5">
                  <h3 className="text-2xl font-bold gradient-text">{selected.title}</h3>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] transition-colors"><FaTimes size={18} /></button>
                </div>
                <p className="text-[var(--color-text-secondary)] mb-5 leading-relaxed">{selected.description}</p>
                {selected.metrics && <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-accent-secondary)]/5 border border-[var(--color-accent-secondary)]/20 mb-5"><span className="font-mono text-sm text-[var(--color-accent-secondary)] font-bold">📊 {selected.metrics}</span></div>}
                <h4 className="font-bold text-sm mb-3 text-[var(--color-text-muted)] uppercase tracking-wider">Key Features</h4>
                <ul className="space-y-2 mb-5">{(selected.features || []).map((f, i) => <li key={i} className="text-sm text-[var(--color-text-secondary)] flex items-start gap-3"><span className="text-[var(--color-accent-primary)] mt-0.5">▹</span>{f}</li>)}</ul>
                <h4 className="font-bold text-sm mb-3 text-[var(--color-text-muted)] uppercase tracking-wider">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-6">{(selected.tech_stack || []).map(t => <span key={t} className="px-3 py-1.5 text-xs rounded-lg gradient-bg text-white font-medium">{t}</span>)}</div>
                <div className="flex gap-3">
                  {selected.github_url && <a href={selected.github_url} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 glass text-sm font-medium rounded-xl flex items-center gap-2 hover:border-[var(--color-accent-primary)]/30 transition-colors"><FaGithub /> View Code</a>}
                  {selected.live_url && <a href={selected.live_url} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 gradient-bg text-white text-sm font-medium rounded-xl flex items-center gap-2"><FaExternalLinkAlt /> Live Demo</a>}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
