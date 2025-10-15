import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FaMusic, FaClock, FaComments } from 'react-icons/fa';
import FAQModal from './FAQModal';

const Differentiators = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isFAQOpen, setIsFAQOpen] = useState(false);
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

    window.addEventListener('highlightFAQModal', handleHighlight);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('highlightFAQModal', handleHighlight);
      window.removeEventListener('click', handleClick);
    };
  }, [showHighlight]);

  const differences = [
    {
      icon: FaMusic,
      title: '独自性の高いMixing',
      description: 'Null.Soundsは独学で海外Mixerの技術を中心に取り入れているため他とは異なるオリジナリティのあるMixingを可能としています。安定感より躍動感のある挑戦的な作品作りを求めている方に特におすすめです。',
    },
    {
      icon: FaClock,
      title: '自由度の高い期限設定',
      description: '大切な記念日に作品を投稿したいですか？Null.Soundsは最短1日～納期設定可能です。また余裕をもって納期設定していただければ複数回のリテイクも可能ですので安心してお任せすることができます。',
    },
    {
      icon: FaComments,
      title: '綿密なヒアリング',
      description: 'Null.Soundsはあなたの作品に全力で向き合うためにあなたが満足いくまで細部までヒアリングを行います。あなたの希望や疑問点どのようなことでもお気軽にお話しください。Discordでの通話を通したヒアリングも可能です。',
    },
  ];

  return (
    <section className="differentiators-section" ref={ref}>
      <motion.div
        className="section-background"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: 'url(/bg2.png)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="differentiators-content"
      >
        <h2 className="section-title">How are we different?</h2>
        <p className="differentiators-intro">
          Null.Soundsと他のMixerは何が違うのでしょうか？
        </p>

        <div className="differentiators-grid">
          {differences.map((diff, index) => (
            <motion.div
              key={diff.title}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              className="diff-card"
            >
              <diff.icon className="diff-icon" />
              <h3>{diff.title}</h3>
              <p>{diff.description}</p>
            </motion.div>
          ))}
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
                width: '162px',
                height: '50px',
                border: '3px solid #00fff9',
                borderRadius: '5px',
                pointerEvents: 'none',
                zIndex: 9,
                boxShadow: '0 0 30px rgba(0, 255, 249, 0.8)',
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
                width: '162px',
                height: '50px',
                border: '3px solid #00fff9',
                borderRadius: '5px',
                pointerEvents: 'none',
                zIndex: 9,
                boxShadow: '0 0 30px rgba(0, 255, 249, 0.8)',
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
            setIsFAQOpen(true);
            setShowHighlight(false);
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 249, 0.6)' }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        >
          よくあるご質問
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

      {/* FAQ Modal */}
      <FAQModal isOpen={isFAQOpen} onClose={() => setIsFAQOpen(false)} />
    </section>
  );
};

export default Differentiators;
