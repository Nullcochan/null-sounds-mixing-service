import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCheck, FaStar } from 'react-icons/fa';

const Pricing = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const plans = [
    {
      name: 'Simple Mix Plan',
      subtitle: '弾き語り、お試し作品など',
      subtitle2: 'シンプルな楽曲に',
      price: '¥2,500',
      features: [
        '簡易Mixing',
        '簡易ピッチ補正',
        '簡易ハモリ生成',
        '簡易マスタリング',
      ],
      popular: false,
    },
    {
      name: 'Balance Mix Plan',
      subtitle: 'コスパ重視でより高い完成度を',
      subtitle2: '目指したい方へ',
      price: '¥5,000',
      features: [
        '通常Mixing',
        'ピッチ補正',
        'ハモリ生成',
        '簡易エフェクト加工',
        '通常マスタリング',
      ],
      popular: false,
    },
    {
      name: 'Complete Mix Plan',
      subtitle: 'Null.Soundsのすべてを',
      subtitle2: 'あなたの作品へ',
      price: '¥8,000',
      features: [
        '高度なMixing',
        'ピッチ補正',
        'ハモリ生成',
        '高度なエフェクト加工',
        '高度なマスタリング',
        '最優先納品',
      ],
      popular: true,
    },
  ];

  return (
    <section className="pricing-section" ref={ref}>
      <motion.div
        className="section-background"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: 'url(/bg4.jpg)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="pricing-content"
      >
        <h2 className="section-title">Pricing Plans</h2>
        <p className="pricing-description">
          あなたのニーズに合わせたプランをお選びください
        </p>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{
                opacity: { duration: 0.6, delay: 0.2 + index * 0.2 },
                y: { duration: 0.6, delay: 0.2 + index * 0.2 },
                scale: { type: "spring", stiffness: 500, damping: 20 }
              }}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              whileHover="hover"
              variants={{
                hover: {
                  scale: 1.05,
                  transition: {
                    type: "spring",
                    stiffness: 500,
                    damping: 20
                  }
                }
              }}
            >
              <motion.div
                className="gradient-glow"
                variants={{
                  hover: {
                    opacity: 0.4,
                    transition: {
                      duration: 0.2
                    }
                  }
                }}
                initial={{ opacity: 0 }}
                animate={{
                  background: [
                    'linear-gradient(45deg, #ff00de, #00fff9)',
                    'linear-gradient(135deg, #ff00de, #00fff9)',
                    'linear-gradient(225deg, #ff00de, #00fff9)',
                    'linear-gradient(315deg, #ff00de, #00fff9)',
                    'linear-gradient(45deg, #ff00de, #00fff9)',
                  ],
                }}
                transition={{
                  background: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  opacity: {
                    duration: 0.8
                  }
                }}
              />
              {plan.popular && (
                <div className="popular-badge">
                  <FaStar /> MOST POPULAR
                </div>
              )}

              <h3 className="plan-name">{plan.name}</h3>
              {plan.subtitle && (
                <p className="plan-subtitle">
                  {plan.subtitle}
                  <br />
                  {plan.subtitle2}
                </p>
              )}
              <div className="plan-price">{plan.price}</div>

              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <FaCheck className="check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

            </motion.div>
          ))}
        </div>

        {/* Options Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="options-section"
        >
          <h3 className="options-title">+Option</h3>
          <div className="options-grid">
            <motion.div
              className="option-card"
              whileHover={{
                scale: 1.05,
                borderColor: '#00fff9',
                boxShadow: '0 0 30px rgba(0, 255, 249, 0.6)',
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 17
              }}
            >
              <h4>動画エンコード</h4>
              <p>音質最優先で動画エンコードを行います</p>
              <span className="option-price">+¥1,000</span>
            </motion.div>
            <motion.div
              className="option-card"
              whileHover={{
                scale: 1.05,
                borderColor: '#1DA1F2',
                boxShadow: '0 0 30px rgba(29, 161, 242, 0.6)',
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 17
              }}
            >
              <h4>コラボ料金</h4>
              <p>コラボ参加者一人一人の個性を引き出します<br />※依頼者以外の参加人数一人につき</p>
              <span className="option-price">+¥3,000</span>
            </motion.div>
            <motion.div
              className="option-card"
              whileHover={{
                scale: 1.05,
                borderColor: '#ff00de',
                boxShadow: '0 0 30px rgba(255, 0, 222, 0.6)',
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 17
              }}
            >
              <h4>ご相談</h4>
              <p>どのようなご相談でも無料で受け付けております</p>
              <span className="option-price free">+¥0 FREE!</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="navigation-buttons"
        >
          <motion.button
            className="nav-btn"
            onClick={() => {
              const aboutSection = document.querySelector('.about-section');
              aboutSection?.scrollIntoView({ behavior: 'smooth', block: 'end' });
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('highlightAboutModal'));
              }, 800);
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 30px rgba(255, 0, 222, 0.6)',
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17
            }}
          >
            サービスの詳細はこちら
          </motion.button>
          <motion.button
            className="nav-btn"
            onClick={() => {
              const diffSection = document.querySelector('.differentiators-section');
              diffSection?.scrollIntoView({ behavior: 'smooth', block: 'end' });
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('highlightFAQModal'));
              }, 800);
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 30px rgba(0, 255, 249, 0.6)',
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17
            }}
          >
            よくあるご質問はこちら
          </motion.button>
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

export default Pricing;
