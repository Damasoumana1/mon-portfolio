import Button from './UI/Button.jsx';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { CALENDLY_URL, WHATSAPP_NUMBER } from '../data/consultationData';

const Consultation = () => {
  const { language } = useLanguage();
  const t = (key) => getTranslation(language, `consultation.${key}`);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t('whatsappMessage'))}`;

  return (
    <div
      id="consultation"
      className="scroll-mt-24 mb-12 p-8 rounded-lg shadow-lg border border-blue-500/30 flex flex-col lg:flex-row lg:items-center gap-8"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="flex-1">
        <h3 className="text-2xl font-semibold mb-3 text-accent">{t('title')}</h3>
        <p className="mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t('description')}</p>
        <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t('terms')}</p>
      </div>
      <div className="flex flex-col gap-4 lg:w-72">
        <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full text-center">
          {t('whatsapp')}
        </Button>
        {CALENDLY_URL && (
          <Button
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center border border-blue-500/30"
            style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
          >
            {t('calendly')}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Consultation;
