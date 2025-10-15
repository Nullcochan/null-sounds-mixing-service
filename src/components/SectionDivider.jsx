import { motion } from 'framer-motion';

const SectionDivider = () => {
  return (
    <div className="section-divider">
      <div className="divider-equalizer">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="divider-eq-bar"
            animate={{
              scaleY: [0.4, 1, 0.6, 0.9, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.08,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionDivider;
