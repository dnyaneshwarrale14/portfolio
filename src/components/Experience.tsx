import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional QA Career Timeline"
          description="1.5 years of hands-on software quality assurance across agile product releases, cross-platform testing, and test automation."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-2.5 top-2 w-0.5 bg-gradient-to-b from-[#C5A059] via-[#1B365D]/40 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle dark:border-slate-800 dark:bg-[#111C2E] sm:p-8"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F8F9FA] bg-[#C5A059] shadow dark:border-[#0B1320] sm:-left-[26px]"
                />

                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800 md:flex-row md:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-3 py-1 font-mono text-xs font-semibold text-[#C5A059]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.experienceBadge}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#1B365D] dark:text-white sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#8F6D2F] dark:text-[#C5A059]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-[#5A6577] dark:text-slate-300 md:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                      <span>{item.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#333333] dark:text-slate-300 sm:text-base">
                  {item.summary}
                </p>

                {/* Core Responsibilities */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8F9FA] p-3 text-sm text-[#333333] dark:border-slate-800 dark:bg-[#0B1320] dark:text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Impact Highlights */}
                {item.highlights.length > 0 && (
                  <div className="mt-6 rounded-xl border border-[#C5A059]/30 bg-[#C5A059]/5 p-4 dark:bg-[#C5A059]/10">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8F6D2F] dark:text-[#E7D4AB]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quality Impact Highlights</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#333333] dark:text-slate-200">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A059]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
