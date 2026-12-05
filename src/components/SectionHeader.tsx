import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`mb-10 sm:mb-12 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8F6D2F] dark:border-[#C5A059]/30 dark:bg-[#C5A059]/15 dark:text-[#E7D4AB] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1B365D] dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#5A6577] dark:text-slate-300 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};
