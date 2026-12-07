import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-forest-deep bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src="/images/brand/logo-light.png"
              alt="180 Degrees Consulting IIT Dhanbad"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-5 font-serif text-lg italic text-brand-lime">
              {SITE_CONFIG.taglines.primary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.missionStatement}
            </p>
            <div className="mt-6 space-y-2 text-xs text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
                <span>{SITE_CONFIG.contact.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-lime" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.generalEmail}`}
                  className="underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.contact.generalEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Linkedin className="h-4 w-4 shrink-0 text-brand-lime" />
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  <span>{SITE_CONFIG.contact.linkedinLabel}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                Consulting Practice
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link to="/about" className="hover:text-white">
                    About Us &amp; Founding Story
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-white">
                    Services &amp; Engagement Models
                  </Link>
                </li>
                <li>
                  <Link to="/approach" className="hover:text-white">
                    Our Consulting Approach
                  </Link>
                </li>
                <li>
                  <Link to="/industries" className="hover:text-white">
                    Industries &amp; Domains
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                Impact &amp; Chapter
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link to="/projects" className="hover:text-white">
                    Our Projects
                  </Link>
                </li>
                <li>
                  <Link to="/achievements" className="hover:text-white">
                    Achievements &amp; Case Wins
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-white">
                    Events &amp; Workshops
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white">
                    Gallery &amp; Culture
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widestCaps text-brand-lime">
                Leadership &amp; Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link to="/team" className="hover:text-white">
                    Executive &amp; Founding Team
                  </Link>
                </li>
                <li>
                  <Link to="/mentors" className="hover:text-white">
                    Our Mentors
                  </Link>
                </li>
                <li>
                  <Link to="/recruitment" className="hover:text-white">
                    Recruitment
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} 180 Degrees Consulting — IIT (ISM) Dhanbad. Established 2025.
          </p>
          <p className="max-w-xl">
            Empowering nonprofits, social enterprises, and impact-driven organisations through strategic consulting.
          </p>
        </div>
      </div>
    </footer>
  );
};
