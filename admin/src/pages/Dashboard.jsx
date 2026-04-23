import { useState, useEffect } from 'react';
import { getProfile, getSkills, getProjects, getEducation, getExperience, getAchievements, getContacts } from '../services/api';
import { HiUser, HiCode, HiCollection, HiAcademicCap, HiBriefcase, HiStar, HiMail } from 'react-icons/hi';

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    Promise.allSettled([
      getSkills(), getProjects(), getEducation(), getExperience(), getAchievements(), getContacts()
    ]).then(([skills, projects, edu, exp, ach, contacts]) => {
      setStats({
        skills: skills.status === 'fulfilled' ? skills.value.data.length : 0,
        projects: projects.status === 'fulfilled' ? projects.value.data.length : 0,
        education: edu.status === 'fulfilled' ? edu.value.data.length : 0,
        experience: exp.status === 'fulfilled' ? exp.value.data.length : 0,
        achievements: ach.status === 'fulfilled' ? ach.value.data.length : 0,
        contacts: contacts.status === 'fulfilled' ? contacts.value.data.length : 0,
        unread: contacts.status === 'fulfilled' ? contacts.value.data.filter(c => !c.is_read).length : 0,
      });
    });
  }, []);

  const cards = [
    { label: 'Skills', value: stats.skills || 0, icon: HiCode, color: 'from-violet-500 to-purple-600' },
    { label: 'Projects', value: stats.projects || 0, icon: HiCollection, color: 'from-cyan-500 to-blue-600' },
    { label: 'Education', value: stats.education || 0, icon: HiAcademicCap, color: 'from-emerald-500 to-green-600' },
    { label: 'Experience', value: stats.experience || 0, icon: HiBriefcase, color: 'from-amber-500 to-orange-600' },
    { label: 'Achievements', value: stats.achievements || 0, icon: HiStar, color: 'from-pink-500 to-rose-600' },
    { label: 'Messages', value: stats.contacts || 0, icon: HiMail, color: 'from-indigo-500 to-blue-600', badge: stats.unread },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ label, value, icon: Icon, color, badge }) => (
          <div key={label} className="glass-card p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
              <Icon className="text-white text-xl" />
            </div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
            </div>
            {badge > 0 && <span className="ml-auto px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">{badge} new</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
