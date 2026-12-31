import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { saveConsent } from '../utils/consent';

const ConsentBanner = ({ onClose }) => {
  const { language } = useLanguage();

  const choose = (granted) => {
    saveConsent(granted);
    onClose();
  };

  const buttonClass = 'flex-1 px-4 py-2 rounded-lg text-sm font-semibold border border-blue-600 transition-colors';

  return (
    <section
      aria-label={getTranslation(language, 'consent.label')}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-50 p-5 rounded-lg shadow-2xl border border-blue-500/30"
      style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
    >
      <p className="text-sm mb-4">{getTranslation(language, 'consent.text')}</p>
      <div className="flex gap-3">
        <button type="button" onClick={() => choose(false)} className={`${buttonClass} hover:bg-blue-500/10`}>
          {getTranslation(language, 'consent.refuse')}
        </button>
        <button type="button" onClick={() => choose(true)} className={`${buttonClass} bg-blue-600 hover:bg-blue-700 text-white`}>
          {getTranslation(language, 'consent.accept')}
        </button>
      </div>
    </section>
  );
};

export default ConsentBanner;
