import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';

const HERO_VIDEOS = [
  '/videos/0091398c-ce1c-4e6a-a5c3-d3b0f2cace2c.mp4.mp4',
  '/videos/094a4647-2b07-4daa-b420-77eeb36e70f2.mp4.mp4',
  '/videos/1389beba-81cb-4489-bb16-4023715591d7.mp4.mp4',
  '/videos/13dd713d-bbbb-4689-aaad-f1f25d6ba63a.mp4.mp4',
  '/videos/30326ad7-49e6-4baa-821c-f3fe801fbf6b.mp4.mp4',
  '/videos/59653dc3-4a0f-438f-97fd-55a7f8deb6be.mp4.mp4',
  '/videos/6b64bf9a-4ca4-482e-b364-e3a92cfbc62c.mp4.mp4',
  '/videos/77b6c083-4218-4cd1-a35e-bdfa8ddae24a.mp4.mp4',
  '/videos/a82f3a34-a02f-44f9-962b-b227c7fb7e47.mp4.mp4',
  '/videos/d56ce8af-7aa9-46b8-9008-fd70dfe26a54.mp4.mp4',
  '/videos/eceb8f0d-8623-43d0-8810-ac9b68413c6e.mp4.mp4',
];

const Hero = () => {
  const [showVideo1, setShowVideo1] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const showVideo1Ref = useRef(true);     // Synchronous tracking of showVideo1 state
  const currentVideoIndexRef = useRef(0); // Currently visible video index
  const nextVideoIndexRef = useRef(1);    // Next video to show (preloaded)
  const timeoutRefs = useRef([]);

  useEffect(() => {
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;

    if (!video1 || !video2) return;

    // Initialize: video1 plays first video, video2 loads second video
    video1.src = HERO_VIDEOS[0];

    video1.addEventListener('loadeddata', () => {
      video1.play().catch(err => console.error('Initial play error:', err));
      video2.src = HERO_VIDEOS[1];
    }, { once: true });

    const scheduleNextTransition = () => {
      // Determine which video element is currently visible using synchronized ref
      const isVideo1Visible = showVideo1Ref.current;
      const visibleVideo = isVideo1Visible ? video1 : video2;
      const hiddenVideo = isVideo1Visible ? video2 : video1;

      // At 4.5s: Start crossfade and play hidden video
      const crossfadeTimeout = setTimeout(() => {
        setIsTransitioning(true);
        hiddenVideo.play().catch(err => console.error('Crossfade play error:', err));
      }, 4500);
      timeoutRefs.current.push(crossfadeTimeout);

      // At 5s: Complete transition and prepare next video
      const switchTimeout = setTimeout(() => {
        setIsTransitioning(false);
        const newShowVideo1 = !isVideo1Visible;
        setShowVideo1(newShowVideo1);
        showVideo1Ref.current = newShowVideo1; // Keep ref in sync

        // Pause the now-hidden video
        visibleVideo.pause();

        // Update indices: current becomes next, next becomes next+1
        currentVideoIndexRef.current = nextVideoIndexRef.current;
        nextVideoIndexRef.current = (nextVideoIndexRef.current + 1) % HERO_VIDEOS.length;

        // Load the new next video into the now-hidden element
        visibleVideo.src = HERO_VIDEOS[nextVideoIndexRef.current];

        // Wait for load, then schedule next transition
        const handleLoaded = () => {
          scheduleNextTransition();
        };
        visibleVideo.addEventListener('loadeddata', handleLoaded, { once: true });
      }, 5000);
      timeoutRefs.current.push(switchTimeout);
    };

    // Start the cycle
    scheduleNextTransition();

    return () => {
      timeoutRefs.current.forEach(timeout => clearTimeout(timeout));
      timeoutRefs.current = [];
    };
  }, []);

  return (
    <section className="hero-section">
      {/* Video Background */}
      <div className="video-background">
        <video
          ref={video1Ref}
          muted
          playsInline
          preload="auto"
          className="hero-video"
          style={{
            opacity: isTransitioning
              ? (showVideo1 ? 0 : 1)
              : (showVideo1 ? 1 : 0)
          }}
        />
        <video
          ref={video2Ref}
          muted
          playsInline
          preload="auto"
          className="hero-video"
          style={{
            opacity: isTransitioning
              ? (showVideo1 ? 1 : 0)
              : (showVideo1 ? 0 : 1)
          }}
        />
        <div className="video-overlay" />
      </div>

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hero-text"
        >
          <h1 className="glitch-text" data-text="Null.Sounds">
            Null.Sounds
          </h1>
          <p className="hero-subtitle">Professional Mixing & Mastering Service</p>
          <p className="hero-description">
            歌い手のための本格的なミキシング・マスタリングサービス
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="hero-cta"
        >
          <button
            className="cta-button"
            onClick={() => {
              const aboutSection = document.querySelector('.about-section');
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            <FaPlay className="play-icon" />
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
