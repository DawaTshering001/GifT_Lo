import { Heart, Camera, Mail, HelpCircle, Stars, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'intro', label: 'Us', icon: Heart },
  { id: 'memories', label: 'Memories', icon: Camera },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'reasons', label: 'Reasons', icon: Stars },
  { id: 'surprise', label: 'Surprise', icon: Sparkles },
];

export default function NavigationBar({ activeSection }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-3xl px-3 sm:px-6">
      <nav
        aria-label="Section navigation"
        className="glass-panel-strong flex items-center justify-between gap-1 rounded-full px-2 py-1.5 shadow-lg shadow-black/30"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              aria-current={isActive ? 'location' : undefined}
              className={`flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-medium transition-all sm:px-3 sm:text-sm ${
                isActive
                  ? 'bg-gradient-to-r from-blossom-500/80 to-lavender-500/80 text-white shadow-glow'
                  : 'text-lavender-200/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline sm:inline">{label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
