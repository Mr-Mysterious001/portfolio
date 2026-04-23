import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

export default function Footer({ profile }) {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[var(--color-text-secondary)] text-sm">
            © {new Date().getFullYear()} {profile?.name || 'Akshay Chandra'}. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
            Built with <FaHeart className="text-[var(--color-accent-tertiary)] mx-1" /> using React & Three.js
          </div>
          <div className="flex items-center gap-4">
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer"
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                <FaGithub size={20} />
              </a>
            )}
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                <FaLinkedin size={20} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors">
                <FaEnvelope size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
