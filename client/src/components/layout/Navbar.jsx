import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import {
  User, GraduationCap, Code2, Boxes,
  Briefcase, Trophy, Mail, Sparkles,
} from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';

const navLinks = [
  { label: 'About', href: '#about', Icon: User },
  { label: 'Education', href: '#education', Icon: GraduationCap },
  { label: 'Skills', href: '#skills', Icon: Code2 },
  { label: 'Projects', href: '#projects', Icon: Boxes },
  { label: 'Experience', href: '#experience', Icon: Briefcase },
  { label: 'Achievements', href: '#achievements', Icon: Trophy },
  { label: 'Contact', href: '#contact', Icon: Mail },
];

/* ─── shared tokens ─────────────────────────────────────── */
const GLASS_BG = 'rgba(6, 6, 18, 0.55)';
const GLASS_BLUR = 'blur(28px) saturate(1.9)';
const BORDER_COLOR = 'rgba(139, 92, 246, 0.18)';
const GLOW_SHADOW =
  '0 0 0 1px rgba(139,92,246,0.14), 0 8px 48px rgba(139,92,246,0.14), 0 2px 80px rgba(6,182,212,0.06)';
const SCROLLED_SHADOW =
  '0 1px 0 rgba(139,92,246,0.35), 0 8px 48px rgba(139,92,246,0.18), 0 0 80px rgba(6,182,212,0.08)';

export default function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pillSpring = { type: 'spring', stiffness: 400, damping: 34 };

  return (
    <>
      {/* ══ DESKTOP ══════════════════════════════════════════════════════════ */}
      <motion.nav
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 hidden md:block"
      >
        {/* Ambient radial behind bar */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% 0%, rgba(139,92,246,0.16) 0%, rgba(6,182,212,0.06) 55%, transparent 100%)',
            opacity: 0.7,
          }}
        />

        {/* Glass surface */}
        <div
          className="relative w-full transition-all duration-500"
          style={{
            background: isScrolled ? GLASS_BG : 'rgba(6,6,18,0.28)',
            backdropFilter: isScrolled ? GLASS_BLUR : 'blur(10px)',
            WebkitBackdropFilter: isScrolled ? GLASS_BLUR : 'blur(10px)',
            borderBottom: `1px solid ${isScrolled ? BORDER_COLOR : 'transparent'}`,
            boxShadow: isScrolled ? SCROLLED_SHADOW : 'none',
          }}
        >
          <div className="w-full px-6 lg:px-10 xl:px-14 flex items-center justify-between h-[62px]">

            {/* Logo */}
            <motion.a
              href="#hero"
              className="flex items-center gap-2.5 shrink-0 group"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg,#8B5CF6,#06B6D4)' }}
                />
                <div
                  className="relative w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-black"
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 60%, #06B6D4 100%)',
                    boxShadow: '0 0 16px rgba(139,92,246,0.5)',
                  }}
                >
                  A
                </div>
              </div>
              <span
                className="text-sm font-bold tracking-wide"
                style={{ color: 'var(--color-text-primary)' }}
              >
                Akshay
              </span>
            </motion.a>

            {/* Nav links — absolutely centered */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-0.5">
              {navLinks.map(({ label, href, Icon }) => {
                const isActive = activeSection === href.slice(1);
                return (
                  <motion.a
                    key={href}
                    href={href}
                    className="relative flex items-center gap-1.5 px-3 py-[7px] text-[12.5px] font-medium rounded-full group"
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.16 }}
                  >
                    {/* Active glow pill */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(6,182,212,0.14))',
                          border: '1px solid rgba(139,92,246,0.32)',
                          boxShadow:
                            '0 0 20px rgba(139,92,246,0.3), inset 0 1px 0 rgba(255,255,255,0.07)',
                        }}
                        transition={pillSpring}
                      />
                    )}

                    {/* Hover surface */}
                    <span
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: 'rgba(255,255,255,0.045)' }}
                    />

                    <Icon
                      size={13}
                      className="relative z-10 shrink-0 transition-colors duration-200"
                      style={isActive
                        ? { color: 'rgb(192,132,252)', filter: 'drop-shadow(0 0 5px rgba(139,92,246,0.7))' }
                        : { color: 'var(--color-text-muted)' }
                      }
                    />
                    <span
                      className="relative z-10 transition-all duration-200"
                      style={isActive
                        ? { color: 'rgb(216,180,254)', textShadow: '0 0 12px rgba(139,92,246,0.5)' }
                        : { color: 'var(--color-text-muted)' }
                      }
                    >
                      {label}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className="rounded-full p-0.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              </div>

              <motion.a
                href="#contact"
                className="relative flex items-center gap-1.5 px-4 py-[7px] text-[12px] font-semibold rounded-full text-white overflow-hidden"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                style={{
                  background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 50%, #0891B2 100%)',
                  boxShadow: '0 0 20px rgba(139,92,246,0.45), 0 0 40px rgba(139,92,246,0.15)',
                }}
              >
                {/* Shimmer sweep */}
                <motion.span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                />
                <Sparkles size={12} className="relative z-10" />
                <span className="relative z-10">Hire Me</span>
              </motion.a>
            </div>

          </div>
        </div>
      </motion.nav>

      {/* ══ MOBILE ═══════════════════════════════════════════════════════════ */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 md:hidden"
      >
        {/* Ambient */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24"
          style={{
            background:
              'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(139,92,246,0.18) 0%, transparent 100%)',
            opacity: 0.55,
          }}
        />

        {/* Top bar */}
        <div
          className="relative w-full"
          style={{
            background: GLASS_BG,
            backdropFilter: GLASS_BLUR,
            WebkitBackdropFilter: GLASS_BLUR,
            borderBottom: `1px solid ${BORDER_COLOR}`,
            boxShadow: GLOW_SHADOW,
          }}
        >
          <div className="flex items-center justify-between px-4 h-14">
            <motion.a href="#hero" className="flex items-center gap-2 group" whileHover={{ scale: 1.03 }}>
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg,#8B5CF6,#06B6D4)' }}
                />
                <div
                  className="relative w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black"
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #3B82F6, #06B6D4)',
                    boxShadow: '0 0 12px rgba(139,92,246,0.45)',
                  }}
                >
                  A
                </div>
              </div>
              <span className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>
                Akshay
              </span>
            </motion.a>

            <div className="flex items-center gap-1">
              <div
                className="rounded-full p-0.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              </div>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-xl transition-colors"
                style={{ color: 'var(--color-text-secondary)' }}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.15 }}
                    className="block"
                  >
                    {mobileOpen ? <HiX size={20} /> : <HiMenu size={20} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-full"
              style={{
                background: 'rgba(5, 5, 16, 0.93)',
                backdropFilter: 'blur(32px) saturate(2)',
                WebkitBackdropFilter: 'blur(32px) saturate(2)',
                borderBottom: `1px solid ${BORDER_COLOR}`,
                boxShadow: '0 24px 60px rgba(0,0,0,0.55), 0 0 40px rgba(139,92,246,0.1)',
              }}
            >
              <div className="px-3 py-3 space-y-0.5">
                {navLinks.map(({ label, href, Icon }, i) => {
                  const isActive = activeSection === href.slice(1);
                  return (
                    <motion.a
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.2 }}
                      className="flex items-center gap-3 px-4 py-3 text-sm rounded-xl transition-all duration-200"
                      style={isActive ? {
                        background:
                          'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))',
                        border: '1px solid rgba(139,92,246,0.25)',
                        boxShadow: '0 0 16px rgba(139,92,246,0.15)',
                        color: 'rgb(216,180,254)',
                      } : {
                        color: 'var(--color-text-secondary)',
                        border: '1px solid transparent',
                      }}
                    >
                      <Icon
                        size={15}
                        style={isActive
                          ? { filter: 'drop-shadow(0 0 5px rgba(139,92,246,0.7))', color: 'rgb(192,132,252)' }
                          : { opacity: 0.55 }
                        }
                      />
                      {label}
                    </motion.a>
                  );
                })}

                <div
                  className="px-4 pb-3 pt-2.5 mt-1"
                  style={{ borderTop: `1px solid ${BORDER_COLOR}` }}
                >
                  <motion.a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="relative flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-xl text-white overflow-hidden"
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 50%, #0891B2 100%)',
                      boxShadow: '0 0 24px rgba(139,92,246,0.4)',
                    }}
                  >
                    <motion.span
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.14) 50%, transparent 65%)',
                        backgroundSize: '200% 100%',
                      }}
                      animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                    />
                    <Sparkles size={14} className="relative z-10" />
                    <span className="relative z-10">Hire Me</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}