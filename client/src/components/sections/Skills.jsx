import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../animations/variants';
import { FaPython, FaJava, FaDatabase, FaGitAlt, FaLinux, FaGoogle, FaBrain, FaChartBar, FaChartLine, FaSearch, FaRocket, FaCogs, FaCheckCircle, FaSitemap, FaSearchPlus, FaChartArea, FaTree } from 'react-icons/fa';
import { SiNumpy, SiPandas, SiScikitlearn, SiJupyter, SiStreamlit } from 'react-icons/si';

const iconMap = {
  'python': FaPython, 'java': FaJava, 'database': FaDatabase, 'git-alt': FaGitAlt,
  'linux': FaLinux, 'google': FaGoogle, 'brain': FaBrain, 'chart-bar': FaChartBar,
  'chart-line': FaChartLine, 'chart-area': FaChartArea, 'search': FaSearch,
  'search-plus': FaSearchPlus, 'rocket': FaRocket, 'cogs': FaCogs,
  'check-circle': FaCheckCircle, 'sitemap': FaSitemap, 'tree': FaTree,
  'vector-square': FaBrain, 'numpy': SiNumpy, 'pandas': SiPandas,
  'sklearn': SiScikitlearn, 'jupyter': SiJupyter, 'streamlit': SiStreamlit,
};

const catConfig = {
  'Languages': { gradient: 'from-violet-600 to-purple-500', glow: 'rgba(139,92,246,0.35)', border: 'rgba(139,92,246,0.3)' },
  'ML/DS': { gradient: 'from-cyan-500 to-blue-500', glow: 'rgba(6,182,212,0.35)', border: 'rgba(6,182,212,0.3)' },
  'NLP/GenAI': { gradient: 'from-pink-500 to-rose-500', glow: 'rgba(236,72,153,0.35)', border: 'rgba(236,72,153,0.3)' },
  'Libraries': { gradient: 'from-emerald-500 to-green-500', glow: 'rgba(34,197,94,0.35)', border: 'rgba(34,197,94,0.3)' },
  'Tools': { gradient: 'from-amber-500 to-orange-500', glow: 'rgba(245,158,11,0.35)', border: 'rgba(245,158,11,0.3)' },
};

export default function Skills({ skills, loading }) {
  if (loading || !skills) return null;

  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.03] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Skills</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">
            Technical <span className="gradient-text">Expertise</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">Technologies and tools I work with</motion.p>
        </motion.div>

        <div className="space-y-10">
          {Object.entries(grouped).map(([category, catSkills], ci) => {
            const config = catConfig[category] || catConfig['Tools'];
            return (
              <motion.div key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-lg`} style={{ boxShadow: `0 8px 25px ${config.glow}` }}>
                    <span className="text-white text-sm font-black">{category.charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-bold">{category}</h3>
                  <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${config.border}, transparent)` }} />
                </div>

                {/* Skill cards grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {catSkills.map((skill, idx) => {
                    const Icon = iconMap[skill.icon] || FaCogs;
                    return (
                      <motion.div
                        key={skill.id}
                        className="group relative cursor-default"
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.06 }}
                        whileHover={{ y: -8, scale: 1.06 }}
                      >
                        {/* Card with gradient border on hover */}
                        <div
                          className="relative p-5 rounded-2xl text-center transition-all duration-500"
                          style={{
                            background: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(6,182,212,0.03), rgba(15,15,35,0.7))',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(139,92,246,0.1)',
                          }}
                        >
                          {/* Hover glow effect */}
                          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `0 0 30px ${config.glow}, inset 0 0 20px ${config.glow.replace('0.35', '0.05')}`, border: `1px solid ${config.border}` }} />

                          {/* Icon */}
                          <div className="relative flex justify-center mb-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--color-bg-tertiary)] group-hover:bg-gradient-to-br group-hover:shadow-lg transition-all duration-500" style={{ '--tw-shadow-color': config.glow }}>
                              <Icon className="text-xl text-[var(--color-text-secondary)] group-hover:text-white transition-colors duration-500" />
                            </div>
                          </div>

                          {/* Name */}
                          <p className="relative text-sm font-semibold mb-3">{skill.name}</p>

                          {/* Progress bar */}
                          <div className="relative w-full h-1.5 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full rounded-full bg-gradient-to-r ${config.gradient}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, delay: idx * 0.06 + 0.3, ease: 'easeOut' }}
                            />
                          </div>
                          <p className="relative text-[10px] text-[var(--color-text-muted)] mt-1.5 font-mono">{skill.proficiency}%</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
