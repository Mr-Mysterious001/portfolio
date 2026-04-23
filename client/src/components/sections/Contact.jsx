import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../animations/variants';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane, FaCheck } from 'react-icons/fa';
import { submitContact } from '../../services/api';

export default function Contact({ profile, loading }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.response?.data?.message || 'Failed to send');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[150px] pointer-events-none" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      <div className="section">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
          <motion.span variants={fadeInUp} className="text-sm font-mono text-[var(--color-accent-secondary)] mb-2 block">
            {'<'}<span className="text-[var(--color-accent-primary)]">Contact</span>{' />'}
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title">Get in <span className="gradient-text">Touch</span></motion.h2>
          <motion.p variants={fadeInUp} className="section-subtitle">Have a question or want to work together? Let's connect!</motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
            {[
              { icon: FaEnvelope, label: 'Email', value: profile?.email, href: `mailto:${profile?.email}`, gradient: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.2)' },
              { icon: FaPhone, label: 'Phone', value: profile?.phone, gradient: 'from-cyan-500 to-blue-500', glow: 'rgba(6,182,212,0.2)' },
              { icon: FaMapMarkerAlt, label: 'Location', value: profile?.location, gradient: 'from-pink-500 to-rose-500', glow: 'rgba(236,72,153,0.2)' },
            ].filter(i => i.value).map(({ icon: Icon, label, value, href, gradient, glow }) => (
              <motion.div key={label} className="glass-card p-5 flex items-center gap-4 group" whileHover={{ x: 10, scale: 1.02 }}
                {...(href ? { as: 'a', href } : {})}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg`} style={{ boxShadow: `0 8px 25px ${glow}` }}>
                  <Icon className="text-white text-lg" />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.15em] font-bold">{label}</p>
                  <p className="text-sm font-medium mt-0.5">{value}</p>
                </div>
              </motion.div>
            ))}
            <div className="flex gap-3 pt-2">
              {profile?.github && (
                <motion.a href={profile.github} target="_blank" rel="noopener noreferrer"
                  className="glass-card p-3.5 hover:border-[var(--color-accent-primary)]/30 transition-all"
                  whileHover={{ y: -5, scale: 1.1 }}>
                  <FaGithub size={22} />
                </motion.a>
              )}
              {profile?.linkedin && (
                <motion.a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                  className="glass-card p-3.5 hover:border-[var(--color-accent-primary)]/30 transition-all"
                  whileHover={{ y: -5, scale: 1.1 }}>
                  <FaLinkedin size={22} />
                </motion.a>
              )}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }} onSubmit={handleSubmit}
            className="glass-card p-7 space-y-5" style={{ boxShadow: '0 0 60px rgba(139,92,246,0.05)' }}>
            <div>
              <label className="block text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.15em] font-bold mb-2">Name</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.15em] font-bold mb-2">Email</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.15em] font-bold mb-2">Message</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={4}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-accent-primary)] focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all resize-none" placeholder="Your message..." />
            </div>
            <motion.button type="submit" disabled={status === 'sending'}
              className="w-full py-3.5 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 disabled:opacity-50 relative overflow-hidden group"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 gradient-bg" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)' }} />
              <span className="relative">
                {status === 'sending' ? 'Sending...' : status === 'success' ? <><FaCheck /> Sent!</> : <><FaPaperPlane /> Send Message</>}
              </span>
            </motion.button>
            {status === 'error' && <p className="text-red-400 text-xs text-center">{errorMsg}</p>}
            {status === 'success' && <p className="text-emerald-400 text-xs text-center">✨ Message sent successfully!</p>}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
