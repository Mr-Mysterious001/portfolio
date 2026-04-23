import { useTheme } from './hooks/useTheme';
import { useApi } from './hooks/useApi';
import { getProfile, getSkills, getProjects, getEducation, getExperience, getAchievements } from './services/api';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { data: profile, loading: profileLoading } = useApi(getProfile);
  const { data: skills, loading: skillsLoading } = useApi(getSkills);
  const { data: projects, loading: projectsLoading } = useApi(getProjects);
  const { data: education, loading: educationLoading } = useApi(getEducation);
  const { data: experience, loading: experienceLoading } = useApi(getExperience);
  const { data: achievements, loading: achievementsLoading } = useApi(getAchievements);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero profile={profile} loading={profileLoading} />
        <About profile={profile} loading={profileLoading} />
        <Education education={education} loading={educationLoading} />
        <Skills skills={skills} loading={skillsLoading} />
        <Projects projects={projects} loading={projectsLoading} />
        <Experience experience={experience} loading={experienceLoading} />
        <Achievements achievements={achievements} loading={achievementsLoading} />
        <Contact profile={profile} loading={profileLoading} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
