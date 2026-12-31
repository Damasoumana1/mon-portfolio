import { useState } from 'react';
import * as motion from 'framer-motion/m';
import ThemeToggle from './UI/ThemeToggle';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();

  const navItems = [
    { key: 'about', section: 'about' },
    { key: 'experience', section: 'experience' },
    { key: 'formation', section: 'formation' },
    { key: 'skills', section: 'skills' },
    { key: 'projects', section: 'projects' },
    { key: 'certificates', section: 'certificates' },
    { key: 'contact', section: 'contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full backdrop-blur-md z-50 shadow-lg"
      style={{ backgroundColor: 'rgba(var(--bg-primary-rgb), 0.8)', borderBottom: '1px solid var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex items-center"
          >
            <span className="text-2xl font-bold text-accent">Soumana</span>
          </motion.div>
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.section}`}
                className="relative cursor-pointer transition-colors duration-300 group"
                style={{ color: 'var(--text-secondary)' }}
              >
                {getTranslation(language, `nav.${item.key}`)}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageSelector />
            <ThemeToggle />
          </div>
          <div className="lg:hidden flex items-center space-x-2">
            <LanguageSelector />
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              aria-label={getTranslation(language, isOpen ? 'nav.closeMenu' : 'nav.openMenu')}
              aria-expanded={isOpen}
              className="p-2"
              style={{ color: 'var(--text-primary)' }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="lg:hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.section}`}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors"
                style={{ color: 'var(--text-secondary)' }}
                onClick={() => setIsOpen(false)}
              >
                {getTranslation(language, `nav.${item.key}`)}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;