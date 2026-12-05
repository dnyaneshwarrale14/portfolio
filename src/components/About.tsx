import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bug,
  CheckSquare,
  GitPullRequest,
  Layers,
  SearchCheck,
  Users,
} from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHT_ICONS = [Layers, SearchCheck, CheckSquare, Users];

export const About: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const showProfileImage = Boolean(PERSONAL_INFO.profileImage.trim()) && !imgError;
  const initials = PERSONAL_INFO.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Detail-Oriented Quality Assurance Built on Real Product Ownership"
          description="1.5 years of hands-on testing experience translating complex product specifications into dependable web, mobile, and API releases."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle dark:border-slate-800 dark:bg-[#111C2E] sm:p-8 lg:col-span-6"
          >
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-800 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C5A059]/60 bg-gradient-to-br from-[#1B365D] to-[#0F2342] shadow-sm">
                {showProfileImage ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    aria-label={`${PERSONAL_INFO.name} profile placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center text-white"
                  >
                    <span className="font-display text-2xl font-bold tracking-wide text-[#E7D4AB]">
                      {initials}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      QA Engineer
                    </span>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#1B365D] dark:text-white sm:text-xl">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs font-semibold text-[#8F6D2F] dark:text-[#C5A059]">
                  {PERSONAL_INFO.role}
                </p>
                <p className="mt-1 text-xs text-[#5A6577] dark:text-slate-400">
                  {PERSONAL_INFO.experience} Experience • {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#333333] dark:text-slate-300 sm:text-base">
              <p>
                I am a Quality Assurance Engineer with{' '}
                <strong className="font-semibold text-[#1B365D] dark:text-[#E7D4AB]">
                  1.5 years of professional experience
                </strong>{' '}
                validating multi-module web platforms, Android and iOS mobile apps, and RESTful
                backend services. My work centers on thinking like both an end user and a system
                debugger—catching subtle defects before they reach production.
              </p>
              <p>
                Across Agile sprints, I apply structured testing methodologies including{' '}
                <strong className="font-semibold text-[#1B365D] dark:text-white">
                  Functional, Regression, Smoke, Sanity, Integration, System, UAT, and Exploratory
                  testing
                </strong>
                . When a failure occurs, I don&apos;t just log a screenshot—I inspect Chrome
                DevTools network calls, API payloads in Postman, SQL state, and mobile logs to
                pinpoint the root cause.
              </p>
              <p>
                I thrive in close collaboration with developers and product managers—reviewing
                acceptance criteria early, writing crisp and reproducible Jira bug reports,
                verifying fixes via targeted retesting, and safeguarding core journeys with
                Selenium WebDriver + Java regression suites.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1B365D] dark:text-slate-200">
                <Bug className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>Actionable Bug Triage</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#1B365D] dark:text-slate-200">
                <GitPullRequest className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>Agile Dev Collaboration</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#1B365D] dark:text-slate-200">
                <CheckSquare className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>Release Sign-Off Rigor</span>
              </div>
            </div>
          </motion.div>

          {/* 4 Pillar Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-subtle transition duration-200 hover:-translate-y-1 hover:border-[#C5A059]/70 hover:shadow-elevated dark:border-slate-800 dark:bg-[#111C2E] dark:hover:border-[#C5A059]/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B365D] text-[#C5A059] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#1B365D] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6577] dark:text-slate-300">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
