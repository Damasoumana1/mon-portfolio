import * as motion from 'framer-motion/m';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { experienceData } from '../data/experienceData';

const formatMonth = (value, language) => {
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric' }).format(new Date(year, month - 1));
};

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.5 },
};

const ExperienceCard = ({ item, language }) => {
  const end = item.end ? formatMonth(item.end, language) : getTranslation(language, 'experience.present');

  return (
    <article className="h-full p-5 rounded-lg shadow-md border border-blue-500/20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <p className="text-sm font-semibold mb-1 text-muted">
        <time dateTime={item.start}>{formatMonth(item.start, language)}</time> – {item.end ? <time dateTime={item.end}>{end}</time> : end}
      </p>
      <h4 className="text-lg font-semibold text-accent">{item.role[language]}</h4>
      <p className="text-sm font-semibold">
        {item.url ? (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
            {item.organization}
          </a>
        ) : item.organization}
        {item.mode && <span className="font-normal text-muted"> · {item.mode[language]}</span>}
      </p>
      {item.points && (
        <ul className={`mt-3 space-y-1 text-sm text-muted ${item.points[language].length > 1 ? 'list-disc pl-5' : ''}`}>
          {item.points[language].map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
    </article>
  );
};

const Experience = () => {
  const { language } = useLanguage();

  return (
    <section id="experience" className="py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 {...reveal} className="text-4xl font-bold text-center mb-12 text-accent">
          {getTranslation(language, 'experience.title')}
        </motion.h2>

        <h3 className="text-2xl font-bold mb-6">{getTranslation(language, 'experience.work')}</h3>
        <ol className="relative ml-2 border-l-2 border-blue-600 space-y-6 mb-14">
          {experienceData.work.map((item) => (
            <motion.li key={item.id} {...reveal} className="relative pl-6 sm:pl-8">
              <span aria-hidden="true" className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-blue-600" />
              <ExperienceCard item={item} language={language} />
            </motion.li>
          ))}
        </ol>

        <h3 className="text-2xl font-bold mb-6">{getTranslation(language, 'experience.community')}</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experienceData.community.map((item) => (
            <motion.li key={item.id} {...reveal}>
              <ExperienceCard item={item} language={language} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
