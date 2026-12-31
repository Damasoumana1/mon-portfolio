import * as motion from 'framer-motion/m';
import { useInView } from 'react-intersection-observer';

const Card = ({ children, className = '' }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className={`p-6 rounded-lg shadow-lg border border-blue-500/15 ${className}`} style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      {children}
    </motion.div>
  );
};

export default Card;