import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { HiHome, HiUser, HiCollection, HiCode, HiAcademicCap, HiBriefcase, HiStar, HiMail, HiLogout } from 'react-icons/hi';

const links = [
  { to: '/', icon: HiHome, label: 'Dashboard' },
  { to: '/profile', icon: HiUser, label: 'Profile' },
  { to: '/skills', icon: HiCode, label: 'Skills' },
  { to: '/projects', icon: HiCollection, label: 'Projects' },
  { to: '/education', icon: HiAcademicCap, label: 'Education' },
  { to: '/experience', icon: HiBriefcase, label: 'Experience' },
  { to: '/achievements', icon: HiStar, label: 'Achievements' },
  { to: '/contacts', icon: HiMail, label: 'Messages' },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-[var(--color-bg-secondary)] border-r border-[var(--color-border)] flex flex-col">
      <div className="p-5 border-b border-[var(--color-border)]">
        <h1 className="text-lg font-bold bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">Admin Panel</h1>
        <p className="text-xs text-[var(--color-text-muted)]">Portfolio Management</p>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive ? 'bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] font-medium' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]'}`}>
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-[var(--color-border)]">
        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 w-full transition-colors">
          <HiLogout size={18} />Logout
        </button>
      </div>
    </aside>
  );
}
