import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, Gauge, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillCategoryId } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_META: Record<
  SkillCategoryId,
  { icon: React.ComponentType<{ className?: string }>; badge: string }
> = {
  testing: { icon: CheckCircle2, badge: '12 Core Skills' },
  automation: { icon: Code2, badge: 'Java + POM' },
  api: { icon: Gauge, badge: 'API & Perf' },
  tools: { icon: Wrench, badge: 'QA Ecosystem' },
};

export const Skills: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories =
    selectedFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedFilter);

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-white/70 py-16 dark:border-slate-800/80 dark:bg-[#0E1829]/60 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Full-Spectrum QA & Test Automation Stack"
            description="Structured capabilities spanning manual verification, Android/iOS mobile QA, REST API testing, and Selenium WebDriver automation."
          />

          {/* Category Filter Tabs */}
          <div
            className="mb-10 flex flex-wrap gap-2 lg:mb-12"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                selectedFilter === 'all'
                  ? 'bg-[#1B365D] text-white shadow-sm dark:bg-[#C5A059] dark:text-[#0B1320]'
                  : 'border border-slate-200 bg-white text-[#5A6577] hover:border-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-300'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  selectedFilter === cat.id
                    ? 'bg-[#1B365D] text-white shadow-sm dark:bg-[#C5A059] dark:text-[#0B1320]'
                    : 'border border-slate-200 bg-white text-[#5A6577] hover:border-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-300'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const meta = CATEGORY_META[category.id];
            const Icon = meta.icon || Cpu;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: catIdx * 0.05 }}
                className={`rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle transition hover:border-[#C5A059]/60 hover:shadow-elevated dark:border-slate-800 dark:bg-[#111C2E] ${
                  category.id === 'testing' && selectedFilter === 'all' ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B365D] text-[#C5A059]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1B365D] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#5A6577] dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#8F6D2F] dark:text-[#E7D4AB]">
                    {meta.badge}
                  </span>
                </div>

                <div
                  className={`mt-5 grid gap-3.5 ${
                    category.id === 'testing' && selectedFilter === 'all'
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : 'sm:grid-cols-1'
                  }`}
                >
                  {category.skills.map((skill, idx) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-100 bg-[#F8F9FA] p-3.5 transition hover:border-[#1B365D]/25 dark:border-slate-800/90 dark:bg-[#0B1320]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1B365D] dark:text-slate-100">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#5A6577] ring-1 ring-slate-200 dark:bg-[#111C2E] dark:text-slate-300 dark:ring-slate-700">
                            {skill.tag}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#8F6D2F] dark:text-[#C5A059]">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                      <div
                        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.65, delay: Math.min(idx * 0.03, 0.3) }}
                          className="h-full rounded-full bg-gradient-to-r from-[#1B365D] to-[#C5A059] dark:from-[#355A8E] dark:to-[#C5A059]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
