import { motion } from 'framer-motion';
import { FaGithub, FaDownload, FaEnvelope } from 'react-icons/fa';
import { HiArrowDown } from 'react-icons/hi';
import HeroScene from '../three/HeroScene';
import Skeleton from '../ui/Skeleton';

const floatVariants = {
  animate: {
    y: [-6, 6, -6],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

export default function Hero({ profile, loading }) {
  if (loading) {
    return (
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="text-center space-y-4">
          <Skeleton width="200px" height="20px" className="mx-auto" />
          <Skeleton width="400px" height="56px" className="mx-auto" />
          <Skeleton width="300px" height="24px" className="mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* 3D Scene Wrapper with rotation and darkened overlay for depth */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 opacity-40"><HeroScene /></div>
      </motion.div>

      {/* Vignette & Dimming Overlay to make text pop */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,25,0.8)_80%)] pointer-events-none" />

      {/* Radial Gradient Glow behind center */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-pink-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Main Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center justify-center w-full"
      >
        {/* Floating wrapper for simulated 3D depth */}
        <motion.div 
          className="relative z-10 w-full flex flex-col items-center"
          variants={floatVariants}
          animate="animate"
        >
          {/* Background Glow specifically tight behind text */}
          <div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-full" />

          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm text-purple-300">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name (Main Heading) */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-2 tracking-tight drop-shadow-[0_0_25px_rgba(168,85,247,0.5)] leading-tight"
          >
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
              {profile?.name || 'Akshay Chandra'}
            </span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={itemVariants} className="mb-2">
            <span className="inline-block text-xl md:text-2xl font-light tracking-wide text-white/90">
              {profile?.title || 'Machine Learning & Data Science Engineer'}
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-white/70 max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed"
          >
            {profile?.subtitle || 'Building intelligent systems with data-driven insights'}
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mt-8 w-full"
          >
            {/* Primary Button */}
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 flex items-center gap-2"
            >
              View Projects <HiArrowDown />
            </a>

            {/* Resume Button */}
            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                download
                className="px-8 py-3.5 rounded-full font-semibold text-sm text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
              >
                <FaDownload className="text-purple-300" /> Resume
              </a>
            )}

            {/* Contact Button */}
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full font-semibold text-sm text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
            >
              <FaEnvelope className="text-blue-300" /> Contact
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-6 mt-10">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-purple-400 hover:scale-110 transition-all duration-300"
              >
                <FaGithub size={24} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-blue-400 hover:scale-110 transition-all duration-300"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator - fade out on scroll down */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1 backdrop-blur-md bg-white/5 shadow-[0_0_10px_rgba(255,255,255,0.05)]">
            <motion.div
              className="w-1.5 h-2.5 rounded-full bg-purple-400 drop-shadow-[0_0_5px_rgba(168,85,247,0.8)]"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}