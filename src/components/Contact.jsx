import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaTwitter, FaTiktok, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const socialLinks = [
    {
      name: 'Twitter/X',
      icon: FaTwitter,
      url: 'https://x.com/Null_Sounds',
      color: '#1DA1F2',
    },
    {
      name: 'TikTok',
      icon: FaTiktok,
      url: 'https://www.tiktok.com/@null_sounds',
      color: '#000000',
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      url: 'https://www.instagram.com/null_sounds/',
      color: '#E4405F',
    },
  ];

  return (
    <section className="contact-section" ref={ref}>
      <motion.div
        className="section-background"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: 'url(/bg5.jpg)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="contact-content"
      >
        <h2 className="section-title">Contact Us</h2>
        <p className="contact-description">
          ご質問は無料で受け付けております
          <br />
          またご依頼なしでもご相談可能ですので
          <br />
          どのような内容でもお気軽にお問い合わせください
        </p>

        {/* Social Media Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="social-links"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-button"
              whileHover={{
                scale: 1.2,
                rotate: 5,
                boxShadow: `0 0 40px ${social.color === '#000000' ? '#00fff9' : social.color}`,
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.3,
                type: "spring",
                stiffness: 400,
                damping: 17
              }}
            >
              <social.icon className="social-icon" />
              <span>{social.name}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact Form Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="contact-form-container"
        >
          <div className="form-header">
            <FaEnvelope className="form-icon" />
            <h3>お問い合わせフォーム</h3>
          </div>

          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfZ6Ol8HZ1Lmi5nkcJtTSfDDhi4FRx9AUQJrCjJobK8cVSmUA/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-form-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEnvelope className="button-icon" />
            お問い合わせ
          </motion.a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="footer"
        >
          <p>&copy; 2025 Null.Sounds. All Rights Reserved.</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
