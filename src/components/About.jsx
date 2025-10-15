import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FaMicrophone, FaHeadphones, FaGuitar, FaDrum } from 'react-icons/fa';
import AboutModal from './AboutModal';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showHighlight, setShowHighlight] = useState(false);

  useEffect(() => {
    const handleHighlight = () => {
      setShowHighlight(true);
    };

    const handleClick = () => {
      if (showHighlight) {
        setShowHighlight(false);
      }
    };

    window.addEventListener('highlightAboutModal', handleHighlight);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('highlightAboutModal', handleHighlight);
      window.removeEventListener('click', handleClick);
    };
  }, [showHighlight]);

  return (
    <section className="about-section" ref={ref}>
      <motion.div
        className="section-background"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: 'url(/bg1.png)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="about-content"
      >
        <h2 className="section-title">About Our Service</h2>
        <p className="about-description">
          プロフェッショナルな音質で、あなたの楽曲を最高の状態に仕上げます。
          <br />
          歌い手の個性を活かしながら、商業レベルのサウンドを提供します。
        </p>

        <div className="features-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="feature-card"
          >
            <FaMicrophone className="feature-icon" />
            <h3>Vocal Mixing</h3>
            <p>ボーカルの魅力を最大限に引き出すミキシング</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="feature-card"
          >
            <FaHeadphones className="feature-icon" />
            <h3>Mastering</h3>
            <p>各配信サービスに最適化されたマスタリング</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="feature-card"
          >
            <FaGuitar className="feature-icon" />
            <h3>Rock Sound</h3>
            <p>パワフルでエッジの効いたロックサウンド</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="feature-card"
          >
            <FaDrum className="feature-icon" />
            <h3>Electronic Mix</h3>
            <p>現代的でクリーンな電子音楽ミックス</p>
          </motion.div>
        </div>

        {/* Modal Trigger Button */}
        {showHighlight && (
          <div style={{
            position: 'absolute',
            bottom: '125px',
            left: '40px',
            pointerEvents: 'none'
          }}>
            <motion.div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '146px',
                height: '50px',
                border: '3px solid #ff00de',
                borderRadius: '5px',
                pointerEvents: 'none',
                zIndex: 9,
                boxShadow: '0 0 30px rgba(255, 0, 222, 0.8)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '146px',
                height: '50px',
                border: '3px solid #ff00de',
                borderRadius: '5px',
                pointerEvents: 'none',
                zIndex: 9,
                boxShadow: '0 0 30px rgba(255, 0, 222, 0.8)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.75
              }}
            />
          </div>
        )}
        <motion.button
          className="section-modal-trigger-btn"
          onClick={() => {
            setIsModalOpen(true);
            setShowHighlight(false);
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 222, 0.6)' }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        >
          サービス詳細
        </motion.button>

        {/* Section Divider */}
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
      </motion.div>

      {/* Modal */}
      <AboutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default About;
