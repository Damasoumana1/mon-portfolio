import { useState } from 'react';
import * as motion from 'framer-motion/m';
import { useInView } from 'react-intersection-observer';
import Button from './UI/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { projectsData } from '../data/projectsData';
import { trackProjectView, trackProjectVideoView } from '../utils/analytics';

const CATEGORIES = ['all', 'finance', 'ai', 'vision', 'web'];

// Couverture de repli pour les projets sans capture d'écran
const ProjectCover = ({ project }) => {
  if (!project.image) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-48 flex flex-col justify-end p-4 bg-gradient-to-br from-blue-700 via-blue-900 to-slate-900"
      >
        <span className="text-white text-2xl font-bold leading-tight">{project.title.split(/ [–-] | ?: /)[0]}</span>
        <span className="text-blue-200 text-sm mt-1">{project.technologies.slice(0, 3).join(' • ')}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      className="w-full h-48 object-cover"
      loading="lazy"
      decoding="async"
    />
  );
};

const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const { language } = useLanguage();

  const [category, setCategory] = useState('all');

  const allProjects = projectsData[language] || projectsData.fr;
  const inCategory = (key) => allProjects.filter((project) => key === 'all' || project.category === key);
  const projects = inCategory(category);

  return (
    <section id="projects" className="py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mb-12 text-accent"
        >
          {getTranslation(language, 'projects.title')}
        </motion.h2>
        <div role="group" aria-label={getTranslation(language, 'projects.filterLabel')} className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border border-blue-600 transition-colors ${category === key ? 'bg-blue-600 text-white' : 'hover:bg-blue-500/20'}`}
            >
              {getTranslation(language, `projects.categories.${key}`)} ({inCategory(key).length})
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className={`flex flex-col rounded-lg shadow-lg overflow-hidden ${project.featured ? 'ring-2 ring-blue-400' : ''}`} style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <div className="relative">
                <ProjectCover project={project} />
                {project.featured && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                    {getTranslation(language, 'projects.mainProject')}
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-accent mb-2">{project.title}</h3>
                <p className="mb-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                <div className="mb-3">
                  <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)', opacity: 0.8 }}>
                    <span className="font-semibold">{getTranslation(language, 'projects.company')}:</span> {project.company}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)', opacity: 0.8 }}>
                    <span className="font-semibold">{getTranslation(language, 'projects.location')}:</span> {project.location}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 flex-wrap mt-auto">
                  {project.url && project.url !== '#' && (
                    <Button
                      onClick={() => {
                        trackProjectView(project.title);
                        window.open(project.url, '_blank');
                      }}
                      className="text-sm flex-1 min-w-0"
                    >
                      {getTranslation(language, 'projects.viewProject')}
                    </Button>
                  )}
                  {project.url === '#' && (
                    <Button
                      variant="secondary"
                      className="text-sm flex-1 min-w-0 opacity-50 cursor-not-allowed"
                      disabled
                    >
                      {getTranslation(language, 'projects.comingSoon') || 'À venir'}
                    </Button>
                  )}
                  {project.videoUrl && (
                    <Button
                      variant="secondary"
                      onClick={() => {
                        trackProjectVideoView(project.title);
                        window.open(project.videoUrl, '_blank');
                      }}
                      className="text-sm flex-1 min-w-0 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      {getTranslation(language, 'projects.viewVideo')}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;