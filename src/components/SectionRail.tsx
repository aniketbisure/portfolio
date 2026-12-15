import { useEffect, useState } from 'react';
import { smoothScrollTo } from '../utils/smoothScroll';
import { playTap } from '../utils/soundEngine';

const RAIL_ITEMS = [
  { id: 'hero', index: '00', label: 'Hero' },
  { id: 'about', index: '01', label: 'About' },
  { id: 'services', index: '02', label: 'Skills' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'github', index: '04', label: 'GitHub' },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.45) {
        setActiveId('hero');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    for (const item of RAIL_ITEMS) {
      if (item.id === 'hero') continue;
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleJump = (id: string) => {
    playTap();
    if (id === 'hero') {
      smoothScrollTo(0);
    } else {
      smoothScrollTo(id);
    }
  };

  return (
    <aside
      aria-label="Section progress rail"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 pointer-events-auto"
    >
      {RAIL_ITEMS.map((item) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleJump(item.id)}
            aria-label={`Jump to ${item.label}`}
            className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
          >
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.2em] transition-all duration-200 ${
                active
                  ? 'opacity-100 translate-x-0 text-[#BBCCD7]'
                  : 'opacity-0 translate-x-1.5 text-[#D7E2EA]/60 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {item.index} {item.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                active
                  ? 'w-7 bg-[#BBCCD7] shadow-[0_0_8px_rgba(187,204,215,0.65)]'
                  : 'w-3 bg-[#D7E2EA]/30 group-hover:w-5 group-hover:bg-[#D7E2EA]/75'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
