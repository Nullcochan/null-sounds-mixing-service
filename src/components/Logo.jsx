import { motion } from 'framer-motion';

const Logo = () => {
  return (
    <motion.div
      className="fixed-logo"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <img src="/logo.png" alt="Null.Sounds" />
    </motion.div>
  );
};

export default Logo;
