import { Briefcase, FolderGit2, Home, Mail, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'projects', label: 'Projects', Icon: FolderGit2 },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export default function SectionNav({ activeSection }) {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="section-nav" aria-label="Section navigation">
      {NAV_ITEMS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          className={`section-nav-btn${activeSection === id ? ' active' : ''}`}
          data-section={id}
          aria-label={label}
          onClick={() => handleScrollTo(id)}
        >
          <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
          <span className="section-tooltip">{label}</span>
        </button>
      ))}
    </aside>
  );
}
