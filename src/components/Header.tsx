import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT US' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'rates', label: 'RATES' },
  { id: 'contact', label: 'CONTACT' },
];

export function Header() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    });

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#E2DDD4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          aria-label="ZO INTERIOR & CO. — Home"
        >
          <span className="w-10 h-11 bg-[#181615] text-[#FAF9F6] flex flex-col items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.02]">
            <svg
              viewBox="0 0 36 40"
              className="w-7 h-8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 16L18 5L31 16V35H5V16Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <text
                x="18"
                y="27"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="Playfair Display, Georgia, serif"
                fontSize="10.5"
                letterSpacing="1.2"
              >
                ZO
              </text>
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base sm:text-lg tracking-[0.08em] text-[#22201E]">
              ZO INTERIOR &amp; CO.
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#7A6F61] mt-1">
              Aizawl · Mizoram
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[11px] tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61] ${
                  isActive
                    ? 'text-[#22201E] font-medium'
                    : 'text-[#5C5750] hover:text-[#22201E]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#22201E] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-[#22201E] hover:text-[#7A6F61] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2DDD4] bg-[#F6F4EF] px-6 py-5"
        >
          <ul className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block py-3 text-xs tracking-[0.2em] uppercase border-b border-[#E2DDD4]/60 transition-colors ${
                      isActive
                        ? 'text-[#22201E] font-medium'
                        : 'text-[#5C5750] hover:text-[#22201E]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
