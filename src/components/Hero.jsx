import Button from './UI/Button.jsx';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { trackCVDownload } from '../utils/analytics';

const Hero = () => {
  const { language } = useLanguage();

  const handleDownloadCV = () => {
    // Track the CV download event
    trackCVDownload();

    // Adapter le CV selon la langue (FR ou EN)
    const isFr = language === 'fr';
    const fileName = isFr ? 'Soumana_DAMA_CV.pdf' : 'Soumana_Dama_Resume.pdf';

    const link = document.createElement('a');
    link.href = `/assets/${fileName}`;
    link.download = fileName;
    link.click();
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Colonne de gauche : Texte */}
          <div
            className="rise text-center lg:text-left"
          >
            <p
              className="text-lg text-muted mb-2"
            >
              {getTranslation(language, 'hero.greeting')}
            </p>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-accent mb-3"
            >
              {getTranslation(language, 'hero.name')}
            </h1>

            {/* Badges d'élite : PyTorch Ambassador & Founder */}
            <div
              className="flex flex-wrap gap-2.5 justify-center lg:justify-start mb-4"
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-orange-500/10 text-orange-800 dark:text-orange-300 border border-orange-500/30 shadow-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-orange-400 mr-2 animate-pulse"></span>
                {getTranslation(language, 'hero.ambassadorBadge')}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-blue-500/10 text-accent border border-blue-500/30 shadow-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-blue-400 mr-2"></span>
                {getTranslation(language, 'hero.founderBadge')}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2"
              style={{ color: 'var(--text-primary)' }}
            >
              {getTranslation(language, 'hero.title')}
            </h2>

            <p
              className="text-sm sm:text-base font-semibold text-accent tracking-wide mb-6 uppercase"
            >
              {getTranslation(language, 'hero.specialization')}
            </p>

            <p
              className="text-base sm:text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {getTranslation(language, 'hero.description')}
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button href="#contact" className="w-full sm:flex-1">{getTranslation(language, 'hero.contactMe')}</Button>
              <Button
                onClick={handleDownloadCV}
                variant="secondary"
                className="w-full sm:flex-1 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M7 10l5 5m0 0l5-5m-5 5V3" />
                </svg>
                {getTranslation(language, 'hero.downloadCV')}
              </Button>
            </div>
            <Button
              href="#consultation"
              variant="secondary"
              className="w-full mt-4 border border-blue-500/40"
            >
              {getTranslation(language, 'hero.bookConsultation')}
            </Button>
          </div>
          {/* Colonne de droite : Image */}
          <div
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-400 shadow-[0_0_35px_rgba(59,130,246,0.45)]"
              >
                <img
                  src="/assets/pro_dama.webp"
                  width="640"
                  height="480"
                  alt="Soumana DAMA"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Message de bienvenue avec effet de défilement amélioré */}
        <div
          className="mt-8 text-center"
        >
          <p className="text-lg text-accent font-medium italic">
            {getTranslation(language, 'hero.welcomeMessage')}
          </p>
        </div>
        {/* Flèche animée */}
        <div
          className="hidden lg:block absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <a href="#about" aria-label={getTranslation(language, 'nav.about')}>
            <div
              className="animate-bounce-slow"
            >
              <svg className="w-10 h-10 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2a1 1 0 00-1 1v12.586l-4.293-4.293a1 1 0 00-1.414 1.414l6 6a1 1 0 001.414 0l6-6a1 1 0 00-1.414-1.414L13 15.586V3a1 1 0 00-1-1z" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;