import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  FileText,
  Layers,
  Package,
  Receipt,
  Shield,
  ShoppingCart,
  Users,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const PROJECT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  hirekr: Users,
  stokly: Package,
  trakilo: Shield,
  proqura: ShoppingCart,
  spendmint: Receipt,
  kagazhub: FileText,
};

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/80 bg-white/70 py-16 dark:border-slate-800/80 dark:bg-[#0E1829]/60 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="My Projects"
            title="Real-World Applications Tested Across Web & Mobile"
            description="Hands-on quality assurance across six production-grade business platforms spanning recruitment, inventory, asset tracking, procurement, expenses, and document management."
          />

          {/* Category Filter */}
          <div
            className="mb-10 flex flex-wrap gap-2 lg:mb-12"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    active
                      ? 'bg-[#1B365D] text-white shadow-sm dark:bg-[#C5A059] dark:text-[#0B1320]'
                      : 'border border-slate-200 bg-white text-[#5A6577] hover:border-[#C5A059] dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-300'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-white/15 text-white dark:bg-[#0B1320]/15 dark:text-[#0B1320]'
                        : 'bg-slate-100 text-[#5A6577] dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] || Layers;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-subtle transition duration-200 hover:-translate-y-1 hover:border-[#C5A059]/75 hover:shadow-elevated dark:border-slate-800 dark:bg-[#111C2E]"
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B365D] text-[#C5A059] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#1B365D] dark:text-white">
                          {project.name}
                        </h3>
                        <p className="text-xs font-medium text-[#8F6D2F] dark:text-[#C5A059]">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Platform badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-md border border-slate-200 bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1B365D] dark:border-slate-700 dark:bg-[#0B1320] dark:text-slate-300"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#5A6577] dark:text-slate-300">
                    {project.summary}
                  </p>

                  {/* Key Modules Tested */}
                  <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                      Modules &amp; Scope Tested
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {project.modules.slice(0, 5).map((mod) => (
                        <li
                          key={mod}
                          className="flex items-center gap-2 text-xs text-[#333333] dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#C5A059]"
                            aria-hidden="true"
                          />
                          <span>{mod}</span>
                        </li>
                      ))}
                      {project.modules.length > 5 && (
                        <li className="pl-5 font-mono text-[11px] text-[#5A6577] dark:text-slate-400">
                          +{project.modules.length - 5} more modules
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="font-mono text-[11px] text-[#5A6577] dark:text-slate-400">
                    {project.testingCoverage.length} QA Layers
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B365D]/5 px-3.5 py-2 text-xs font-semibold text-[#1B365D] transition hover:bg-[#1B365D] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:bg-[#C5A059]/15 dark:text-[#E7D4AB] dark:hover:bg-[#C5A059] dark:hover:text-[#0B1320]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Details</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1320]/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#111C2E] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8F6D2F] dark:text-[#C5A059]">
                    {selectedProject.domain}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-[#1B365D] dark:text-white"
                  >
                    {selectedProject.name} – {selectedProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#5A6577] transition hover:border-[#C5A059] hover:text-[#1B365D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] dark:border-slate-700 dark:text-slate-300 dark:hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#333333] dark:text-slate-300 sm:text-base">
                {selectedProject.summary}
              </p>

              {/* Modules */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                  Modules &amp; Functional Areas Tested
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-lg border border-slate-200 bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#1B365D] dark:border-slate-700 dark:bg-[#0B1320] dark:text-slate-200"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>

              {/* QA Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                  Key QA Responsibilities &amp; Verification Scenarios
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.qaHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8F9FA] p-3 text-sm text-[#333333] dark:border-slate-800 dark:bg-[#0B1320] dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Testing Coverage & Tools */}
              <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                    Testing Coverage
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.testingCoverage.map((cov) => (
                      <span
                        key={cov}
                        className="rounded-md bg-[#1B365D]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1B365D] dark:bg-[#C5A059]/15 dark:text-[#E7D4AB]"
                      >
                        {cov}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] dark:text-[#E7D4AB]">
                    Tools Utilized
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-slate-200 px-2.5 py-1 font-mono text-[11px] text-[#5A6577] dark:border-slate-700 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
