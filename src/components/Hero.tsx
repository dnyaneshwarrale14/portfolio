import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  Linkedin,
  MapPin,
  ShieldCheck,
  Smartphone,
  Terminal,
  Webhook,
} from 'lucide-react';
import { HERO_METRICS, PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

const SUITE_CHECKS = [
  {
    id: 'web',
    label: 'Web E2E & Cross-Browser',
    icon: Terminal,
    suite: 'Selenium + TestNG (POM)',
    checks: ['Auth & RBAC Permissions', 'Form & Boundary Validation', 'Regression Suite (48/48)'],
  },
  {
    id: 'mobile',
    label: 'Mobile & iOS QA',
    icon: Smartphone,
    suite: 'Android Studio & iOS Builds',
    checks: ['Responsive Gesture Flows', 'Push & Deep-Link States', 'Network Flakiness Handling'],
  },
  {
    id: 'api',
    label: 'REST API Verification',
    icon: Webhook,
    suite: 'Postman + SQL Assertions',
    checks: ['2xx/4xx Status Contracts', 'JSON Schema & Auth Tokens', 'DB Ledger Reconciliation'],
  },
];

export const Hero: React.FC<HeroProps> = ({ onDownloadResume, onPreviewResume }) => {
  const [selectedSuite, setSelectedSuite] = useState<string>('web');

  const activeSuite = SUITE_CHECKS.find((item) => item.id === selectedSuite) ?? SUITE_CHECKS[0];

  return (
    <section
      id="hero"
      className="bg-qa-grid relative overflow-hidden border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C5A059]/10 blur-3xl dark:bg-[#C5A059]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#1B365D]/10 blur-3xl dark:bg-[#1B365D]/25"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1B365D]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#1B365D] shadow-subtle dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B365D] dark:text-[#E7D4AB]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Available for QA Opportunities
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-[#5A6577] dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#1B365D] dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Hi, I&apos;m <span className="text-[#1B365D] dark:text-white">Dnyaneshwar Rale</span>
            </h1>

            <p className="mt-3 flex items-center gap-2.5 font-display text-lg font-bold text-[#B0893F] dark:text-[#C5A059] sm:text-xl">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{PERSONAL_INFO.headlineTitle}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#333333] dark:text-slate-300 sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Focus Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {PERSONAL_INFO.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-slate-200 bg-white/90 px-2.5 py-1 font-mono text-xs font-medium text-[#1B365D] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B365D] px-6 py-3.5 text-sm font-semibold text-white shadow-elevated transition hover:-translate-y-0.5 hover:bg-[#152A49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:bg-[#C5A059] dark:text-[#0B1320] dark:hover:bg-[#D9BC7F]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B365D]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#1B365D] shadow-subtle transition hover:-translate-y-0.5 hover:border-[#C5A059] hover:text-[#152A49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-white dark:hover:border-[#C5A059]"
              >
                <Download className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onPreviewResume}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-medium text-[#5A6577] transition hover:text-[#1B365D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:text-slate-300 dark:hover:text-[#E7D4AB]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview CV</span>
              </button>
            </div>

            {/* Social quick links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#5A6577] dark:text-slate-400">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1B365D] transition hover:text-[#B0893F] dark:text-slate-200 dark:hover:text-[#C5A059]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive QA Verification Console Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-elevated dark:border-slate-700/80 dark:bg-[#111C2E] sm:p-6">
              {/* Console Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B365D] text-[#C5A059]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#1B365D] dark:text-white">
                      QA Quality Readiness Board
                    </p>
                    <p className="font-mono text-[11px] text-[#5A6577] dark:text-slate-400">
                      STLC • Cross-Platform Verification
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  RELEASE READY
                </span>
              </div>

              {/* Interactive Suite Selector */}
              <div className="mt-4 grid grid-cols-3 gap-2" role="tablist" aria-label="QA Suites">
                {SUITE_CHECKS.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === selectedSuite;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSuite(item.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                        active
                          ? 'border-[#1B365D] bg-[#1B365D] text-white shadow-sm dark:border-[#C5A059] dark:bg-[#C5A059]/15 dark:text-[#E7D4AB]'
                          : 'border-slate-200 bg-[#F8F9FA] text-[#5A6577] hover:border-[#C5A059]/60 dark:border-slate-700 dark:bg-[#0B1320] dark:text-slate-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[11px] font-semibold leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Suite Details */}
              <div className="mt-4 rounded-xl border border-slate-200/80 bg-[#F8F9FA] p-4 dark:border-slate-800 dark:bg-[#0B1320]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1B365D] dark:text-[#E7D4AB]">
                    {activeSuite.suite}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    100% Verified
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {activeSuite.checks.map((check) => (
                    <li
                      key={check}
                      className="flex items-center gap-2 text-xs text-[#333333] dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Metrics Grid */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-[#152238]"
                  >
                    <p className="text-[11px] font-medium text-[#5A6577] dark:text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#1B365D] dark:text-white">
                      {metric.value}
                    </p>
                    <p className="font-mono text-[10px] text-[#8F6D2F] dark:text-[#C5A059]">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
