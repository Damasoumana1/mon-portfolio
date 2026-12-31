import * as motion from 'framer-motion/m';
import { useInView } from 'react-intersection-observer';

const ProgressBar = ({ label, value, className = '' }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className={`flex flex-col ${className}`}
    >
      <div className="flex justify-between mb-1">
        <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ color: 'var(--accent-text)' }}>{value}%</span>
      </div>
      <div className="w-full rounded-full h-2.5 overflow-hidden" style={{ backgroundColor: 'rgba(148, 163, 184, 0.2)' }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-blue-600 h-2.5 rounded-full origin-left"
          style={{ width: `${value}%` }}
        ></motion.div>
      </div>
    </motion.div>
  );
};

export default ProgressBar;