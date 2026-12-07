import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

interface NavSubItem {
  label: string;
  to: string;
  description: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'practice',
    label: 'Practice',
    items: [
      {
        label: 'About Us',
        to: '/about',
        description: 'Global 180DC network, chapter mission & founding story',
      },
      {
        label: 'Our Services',
        to: '/services',
        description: 'Six core practice areas & client engagement models',
      },
      {
        label: 'Our Approach',
        to: '/approach',
        description: 'Five-stage research-backed consulting methodology',
      },
      {
        label: 'Industries & Domains',
        to: '/industries',
        description: 'Eight priority sectors across social & commercial domains',
      },
    ],
  },
  {
    id: 'work',
    label: 'Work',
    items: [
      {
        label: 'Our Projects',
        to: '/projects',
        description: 'Space Era Germany, CRY India, iDC & BuzzHive case studies',
      },
      {
        label: 'Achievements',
        to: '/achievements',
        description: "Nexus '25, Consultrix 2025 & national case competition podiums",
      },
    ],
  },
  {
    id: 'people',
    label: 'People',
    items: [
      {
        label: 'Our Team',
        to: '/team',
        description: 'Season 2 Executive Board & Season 1 Founding cohort',
      },
      {
        label: 'Our Mentors',
        to: '/mentors',
        description: 'Industry advisors from BCG, Bain, Accenture & 180DC APAC',
      },
      {
        label: 'Recruitment',
        to: '/recruitment',
        description: 'Consultant skills, selection process & cycle updates',
      },
    ],
  },
  {
    id: 'campus',
    label: 'Campus',
    items: [
      {
        label: 'Events & Workshops',
        to: '/events',
        description: "Orientation '25, training sessions & Executive Training '26",
      },
      {
        label: 'Gallery',
        to: '/gallery',
        description: 'Authentic chapter moments from Dhanbad & Delhi Summit',
      },
    ],
  },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isGroupActive = (group: NavGroup) =>
    group.items.some((item) => pathname === item.to);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-forest/15 bg-paper/95 backdrop-blur-md'
          : 'border-b border-forest/10 bg-paper/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          aria-label="180 Degrees Consulting IIT (ISM) Dhanbad Home"
        >
          <img
            src="/images/brand/logo-dark.png"
            alt="180 Degrees Consulting IIT Dhanbad"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <Link
            to="/"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              pathname === '/'
                ? 'text-forest underline decoration-brand decoration-2 underline-offset-8'
                : 'text-charcoal hover:text-forest'
            }`}
          >
            Home
          </Link>

          {NAV_GROUPS.map((group) => {
            const active = isGroupActive(group);
            const isOpen = openDropdown === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    active
                      ? 'text-forest underline decoration-brand decoration-2 underline-offset-8'
                      : 'text-charcoal hover:text-forest'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-forest' : 'text-charcoal-subtle'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full w-80 pt-2"
                    >
                      <div className="border border-forest/15 bg-white p-2 shadow-lg">
                        <div className="border-b border-forest/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widestCaps text-charcoal-subtle">
                          {group.label}
                        </div>
                        <div className="mt-1 space-y-0.5">
                          {group.items.map((item) => {
                            const selected = pathname === item.to;
                            return (
                              <Link
                                key={item.to}
                                to={item.to}
                                className={`block px-3 py-2.5 transition-colors ${
                                  selected
                                    ? 'bg-brand-tint text-forest'
                                    : 'hover:bg-paper text-charcoal'
                                }`}
                              >
                                <div className="flex items-center justify-between text-sm font-semibold">
                                  <span>{item.label}</span>
                                  {selected && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs leading-snug text-charcoal-muted">
                                  {item.description}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <Link
            to="/contact"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              pathname === '/contact'
                ? 'text-forest underline decoration-brand decoration-2 underline-offset-8'
                : 'text-charcoal hover:text-forest'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact?intent=partner"
            className="hidden items-center gap-2 bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:inline-flex"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-brand-lime" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-forest/20 p-2 text-charcoal transition-colors hover:border-forest hover:text-forest lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-forest/15 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
              <div className="flex items-center justify-between border-b border-forest/10 pb-3">
                <Link
                  to="/"
                  className={`text-base font-semibold ${
                    pathname === '/' ? 'text-forest' : 'text-charcoal'
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/contact?intent=partner"
                  className="inline-flex items-center gap-1.5 bg-forest px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  <span>Let&apos;s Collaborate</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-lime" />
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {NAV_GROUPS.map((group) => (
                  <div key={group.id}>
                    <div className="mb-2 font-mono text-[11px] uppercase tracking-widestCaps text-forest">
                      {group.label}
                    </div>
                    <div className="space-y-1 border-l border-forest/15 pl-3">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`block py-1.5 text-sm font-medium ${
                            pathname === item.to
                              ? 'font-semibold text-forest'
                              : 'text-charcoal-muted hover:text-forest'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-forest/10 pt-3">
                <Link
                  to="/contact"
                  className="block py-1.5 text-sm font-semibold text-charcoal hover:text-forest"
                >
                  Contact Us &amp; Client Enquiries
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
