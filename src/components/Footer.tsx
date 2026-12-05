import React from 'react';
import { Linkedin, Mail, Phone, ShieldCheck } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#1B365D] text-slate-200 dark:border-slate-800 dark:bg-[#070D17]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C5A059]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-white">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-slate-300">
                {PERSONAL_INFO.role} • {PERSONAL_INFO.location}
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="transition hover:text-[#C5A059] focus:outline-none focus-visible:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              aria-label="Call Mobile Number"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#C5A059] hover:text-[#C5A059]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PERSONAL_INFO.name}. Crafted with precision for Quality Assurance.
          </p>
          <p className="font-mono text-[11px]">
            Manual • Web • Mobile &amp; iOS • API • Selenium Automation
          </p>
        </div>
      </div>
    </footer>
  );
};
