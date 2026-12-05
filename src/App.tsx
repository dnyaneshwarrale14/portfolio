import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollToTop } from './components/ScrollToTop';
import { Skills } from './components/Skills';
import { useTheme } from './hooks/useTheme';
import { triggerResumeDownload } from './utils/resumeGenerator';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);

  const handleDownloadResume = () => {
    triggerResumeDownload();
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 3200);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#333333] transition-colors duration-300 dark:bg-[#0B1320] dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1B365D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
      />

      <main id="main-content">
        <Hero
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setResumeOpen(true)}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={handleDownloadResume}
      />

      {/* Resume Download Toast */}
      <AnimatePresence>
        {downloadToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-xl border border-[#C5A059]/40 bg-[#1B365D] px-4 py-3 text-sm font-medium text-white shadow-elevated"
          >
            <CheckCircle2 className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
            <span>Resume PDF downloaded (Dnyaneshwar_Rale_QA_Engineer_Resume.pdf)</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
