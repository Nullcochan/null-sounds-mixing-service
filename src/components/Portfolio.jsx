import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaYoutube } from 'react-icons/fa';

const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="portfolio-section" ref={ref}>
      <motion.div
        className="section-background"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: 'url(/bg3.png)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="portfolio-content"
      >
        <h2 className="section-title">Portfolio</h2>
        <p className="portfolio-description">
          これまでの実績をご覧ください
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="video-container"
        >
          {/* YouTube埋め込みプレースホルダー */}
          <div className="youtube-placeholder">
            <FaYoutube className="youtube-icon" />
            <p className="placeholder-text">YouTube動画をここに埋め込みます</p>
            <p className="placeholder-instruction">
              iframe embedコードをここに追加してください
            </p>
            {/*
            実際の埋め込み例:
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            */}
          </div>
        </motion.div>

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
    </section>
  );
};

export default Portfolio;
