# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Null.Sounds Mixing Service Landing Page

A professional landing page for Null.Sounds, a mixing and mastering service targeting Japanese singers. Built with React 19, Vite, and Framer Motion with a monochrome theme featuring neon accents.

## Project Overview

**Stack:**
- React 19.1.1
- Vite 7.1.7
- Framer Motion 12.23.22
- React Icons 5.5.0

**Theme:**
- Background: #000000 (black)
- Primary Accent: #ff00de (magenta)
- Secondary Accent: #00fff9 (cyan)
- Typography: Orbitron (headings), Rajdhani (body), Noto Sans JP (Japanese)

## Commands

```bash
# Development server (runs on http://localhost:5173 by default)
npm run dev

# Production build (creates dist/ folder)
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Architecture

### Component Structure

```
App.jsx
   Logo.jsx              # Fixed top-left logo
   Hero.jsx              # Video background with crossfade transitions
   About.jsx             # Service introduction with modal trigger button
   Differentiators.jsx   # "How are we different?" with FAQ modal trigger
   Portfolio.jsx         # YouTube embed placeholder with full background
   Pricing.jsx           # 3 pricing plans + options with full background
   Contact.jsx           # Google Forms button + SNS links

Shared Components:
   Modal.jsx             # Reusable modal with nested structure
   FAQModal.jsx          # FAQ accordion using Modal component
```

### Key Technical Implementations

#### 1. Modal System (Modal.jsx)

**Critical Structure:** Modal content must be nested inside overlay for proper flexbox centering:

```jsx
<motion.div className="modal-overlay" onClick={onClose}>
  <motion.div className="modal-content" onClick={(e) => e.stopPropagation()}>
    {/* Modal content here */}
  </motion.div>
</motion.div>
```

**CSS Centering Pattern:**
```css
.modal-overlay {
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  /* NO padding or margin here */
}

.modal-content {
  position: relative;
  width: 90%;
  max-width: 700px;
  /* NO margin: 0 auto - conflicts with flexbox */
}
```

**Important:**
- Never use sibling structure for overlay and content
- Avoid conflicting properties: `padding` on overlay, `margin: 0 auto` on content
- Body scroll is prevented when modal is open via `document.body.style.overflow = 'hidden'`
- Escape key closes modal
- Click outside (overlay) closes modal, click inside (content) does not

#### 2. Section Modal Buttons

Modal trigger buttons are positioned outside feature cards at section bottom-left:

```css
.section-modal-trigger-btn {
  position: absolute;
  bottom: 125px;  /* Updated from 100px on 2025-01-09 */
  left: 40px;
  /* Styled with border glow on hover */
}
```

Used in About.jsx ("サービス詳細") and Differentiators.jsx ("よくあるご質問").

**Recent Change:** Button position raised by 25px (from `bottom: 100px` to `bottom: 125px`) for better visual spacing.

#### 3. Scroll Behavior

**Smooth scrolling without snap:**
```css
html {
  scroll-behavior: smooth;
  overflow-y: scroll;
  /* NO scroll-snap-type - causes jerky stops */
}
```

**Critical:** Do NOT use `scroll-snap-type: y mandatory` as it creates unwanted stopping behavior and can prevent mouse wheel from working smoothly.

#### 4. Video Background Crossfade (Hero.jsx:28-86)

**Architecture:** Two video elements that alternate between visible/hidden states. Uses ref-based video source management to avoid React re-render issues.

**CRITICAL FIX (2025-01-09):** The video loop system had a fatal flaw causing 2nd cycle failures. The fix introduces synchronized state tracking.

```jsx
const [showVideo1, setShowVideo1] = useState(true);
const [isTransitioning, setIsTransitioning] = useState(false);
const video1Ref = useRef(null);
const video2Ref = useRef(null);
const showVideo1Ref = useRef(true);     // NEW: Synchronous tracking
const currentVideoIndexRef = useRef(0); // Currently visible video index
const nextVideoIndexRef = useRef(1);    // Next video to show (preloaded)
const timeoutRefs = useRef([]);

useEffect(() => {
  const video1 = video1Ref.current;
  const video2 = video2Ref.current;

  // Initialize: video1 loads and plays first, then video2 loads second
  video1.src = videos[0];

  video1.addEventListener('loadeddata', () => {
    video1.play();
    video2.src = videos[1];
  }, { once: true });

  const scheduleNextTransition = () => {
    // CRITICAL: Use showVideo1Ref.current, NOT currentVideoIndexRef % 2
    const isVideo1Visible = showVideo1Ref.current;
    const visibleVideo = isVideo1Visible ? video1 : video2;
    const hiddenVideo = isVideo1Visible ? video2 : video1;

    // At 4.5s: Start crossfade and play hidden video
    const crossfadeTimeout = setTimeout(() => {
      setIsTransitioning(true);
      hiddenVideo.play();
    }, 4500);
    timeoutRefs.current.push(crossfadeTimeout);

    // At 5s: Complete transition and prepare next video
    const switchTimeout = setTimeout(() => {
      setIsTransitioning(false);
      const newShowVideo1 = !isVideo1Visible;
      setShowVideo1(newShowVideo1);
      showVideo1Ref.current = newShowVideo1; // Keep ref in sync

      visibleVideo.pause();

      // Update indices: current becomes next, next becomes next+1
      currentVideoIndexRef.current = nextVideoIndexRef.current;
      nextVideoIndexRef.current = (nextVideoIndexRef.current + 1) % videos.length;

      // Load the new next video into the now-hidden element
      visibleVideo.src = videos[nextVideoIndexRef.current];

      // Wait for load before scheduling next cycle
      visibleVideo.addEventListener('loadeddata', () => {
        scheduleNextTransition();
      }, { once: true });
    }, 5000);
    timeoutRefs.current.push(switchTimeout);
  };

  scheduleNextTransition();

  return () => {
    timeoutRefs.current.forEach(timeout => clearTimeout(timeout));
    timeoutRefs.current = [];
  };
}, []);
```

**Critical Implementation Details:**
- **Synchronous state tracking:** `showVideo1Ref` mirrors `showVideo1` state for immediate access
- **Separate index tracking:** `currentVideoIndexRef` (visible) and `nextVideoIndexRef` (preloaded)
- **NO modulo arithmetic for element selection:** NEVER use `currentVideoIndexRef.current % 2` to determine which element is visible
- **Index update order:** Current = Next, then Next = Next + 1 (prevents off-by-one errors)
- **11 videos (odd count):** System works with odd video counts; modulo arithmetic fails on 2nd cycle
- **Timer-based:** Uses setTimeout, NOT video `ended` event
- **Loop handling:** Waits for `loadeddata` event before scheduling next transition

**Root Cause of 2nd Cycle Failure:**
The original code used `currentIndexRef.current % 2 === 0` to determine which video element was visible. With 11 videos (odd count), this calculation becomes out of sync with the actual `showVideo1` state after one complete cycle, causing the wrong video element to be manipulated on the 2nd cycle's 2nd transition (index 0→1→2).

**Why It Failed Specifically at 2nd Cycle, 2nd Video:**
1. After 11 transitions (1st cycle complete), `currentIndexRef = 0` but `showVideo1 = true`
2. The % 2 calculation assumes `showVideo1 = false` when index is odd
3. At transition 1→2 (2nd video of 2nd cycle), the mismatch causes wrong element targeting
4. `visibleVideo.src` updates wrong element → `loadeddata` never fires → loop stops

**The Fix:**
- Use `showVideo1Ref.current` (actual state) instead of `currentIndexRef.current % 2` (assumption)
- Keep ref synchronized with state on every update
- Separate current/next index tracking prevents calculation errors

**Common Pitfalls:**
❌ Using `currentVideoIndexRef.current % 2` to determine visible element (breaks on odd video counts)
❌ Updating `currentIndexRef` then immediately calculating next index (off-by-one error)
❌ Setting src in JSX causes React re-renders to update src at wrong times
❌ Calling `video.load()` interrupts play() requests (AbortError)
❌ Setting `currentTime = 0` triggers new load request
❌ Using state for currentIndex causes src changes during re-renders

#### 5. Background Image Layering

Sections use absolute positioned backgrounds with specific opacities:

- **About, Differentiators, Contact:** 50% opacity backgrounds
- **Portfolio, Pricing:** 100% opacity backgrounds
- Background height: 120% with -10% top offset to cover integrated dividers

**Important:** Framer Motion's `animate` prop controls opacity, not CSS:

```jsx
<motion.div
  className="section-background"
  initial={{ opacity: 0 }}
  animate={isInView ? { opacity: 0.5 } : { opacity: 0 }}
  style={{ backgroundImage: 'url(/bg1.png)' }}
/>
```

#### 6. FAQ Accordion (FAQModal.jsx)

Expandable FAQ items with AnimatePresence:

```jsx
<AnimatePresence>
  {openIndex === index && (
    <motion.div
      className="faq-answer"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <p style={{ whiteSpace: 'pre-line' }}>A. {faq.answer}</p>
    </motion.div>
  )}
</AnimatePresence>
```

**Important:**
- Use `whiteSpace: 'pre-line'` to preserve line breaks in Japanese text
- FAQ subtitle displays "Q&A" in neon cyan (#00fff9) matching border color
- Asterisks were removed from `*Q&A*` on 2025-01-09 for cleaner appearance

#### 7. Pricing Card Hover Glow (Pricing.jsx:96-123)

Magenta/cyan gradient glow with spring animations:

```jsx
<motion.div
  className="gradient-glow"
  variants={{ hover: { opacity: 0.4 } }}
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
    background: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    opacity: { duration: 0.8 }
  }}
/>
```

**Spring animation settings for instant response:**
- stiffness: 400
- damping: 17

#### 8. Integrated Section Dividers

Animated equalizer bars integrated at bottom of About, Differentiators, Portfolio, Pricing:

```jsx
<div className="section-divider">
  <div className="divider-equalizer">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="divider-eq-bar"
        animate={{ scaleY: [0.4, 1, 0.6, 0.9, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, delay: i * 0.08 }}
      />
    ))}
  </div>
</div>
```

#### 9. Cross-Section Navigation (Pricing.jsx)

Navigation buttons enable smooth scrolling with modal highlight animation:

```jsx
<motion.button
  onClick={() => {
    const aboutSection = document.querySelector('.about-section');
    aboutSection?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('highlightAboutModal'));
    }, 800);
  }}
>
  サービスの詳細はこちら
</motion.button>
```

**Pattern:**
1. Scroll to target section using `scrollIntoView`
2. Wait 800ms for scroll animation to complete
3. Dispatch custom event to highlight modal button
4. Target section listens for event and shows pulsing border animation

**Used in:** Pricing section navigation to About (service details) and Differentiators (FAQ)

#### 10. Hero Waveform (Hero.jsx:109-128)

100 animated bars with randomized heights:

```jsx
{[...Array(100)].map((_, i) => (
  <motion.div
    key={i}
    className="wave-bar"
    animate={{
      height: [
        Math.random() * 100 + 20,
        Math.random() * 150 + 30,
        Math.random() * 100 + 20,
      ],
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      delay: i * 0.05,
    }}
  />
))}
```

## Public Assets

### Videos (public/videos/)
11 video files for Hero background crossfade:
- 0091398c-ce1c-4e6a-a5c3-d3b0f2cace2c.mp4.mp4
- 094a4647-2b07-4daa-b420-77eeb36e70f2.mp4.mp4
- 1389beba-81cb-4489-bb16-4023715591d7.mp4.mp4
- 13dd713d-bbbb-4689-aaad-f1f25d6ba63a.mp4.mp4
- 30326ad7-49e6-4baa-821c-f3fe801fbf6b.mp4.mp4
- 59653dc3-4a0f-438f-97fd-55a7f8deb6be.mp4.mp4
- 6b64bf9a-4ca4-482e-b364-e3a92cfbc62c.mp4.mp4
- 77b6c083-4218-4cd1-a35e-bdfa8ddae24a.mp4.mp4
- a82f3a34-a02f-44f9-962b-b227c7fb7e47.mp4.mp4
- d56ce8af-7aa9-46b8-9008-fd70dfe26a54.mp4.mp4
- eceb8f0d-8623-43d0-8810-ac9b68413c6e.mp4.mp4

### Background Images (public/)
- bg1.png - About section (50% opacity)
- 2.png - Differentiators section (50% opacity)
- bg3.png - Portfolio section (100% opacity)
- bg4.jpg - Pricing section (100% opacity)
- 5.jpg - Contact section (50% opacity)

### Other Assets
- logo.png - Fixed top-left logo

## Deployment Notes

### For ConoHa WING or Static Hosting

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to your server

3. **Important:** Ensure all files in `public/` (especially `videos/` directory) are uploaded, as they are copied to `dist/` during build

4. **File size consideration:** 11 video files may be large - ensure sufficient server storage and bandwidth

### Configuration

No environment variables required. All assets use relative paths from `public/`.

## Pricing Plans

- **Simple Mix Plan:** ¥2,500 (basic mixing for acoustic/simple songs)
- **Balance Mix Plan:** ¥5,000 (standard mixing with good value)
- **Complete Mix Plan:** ¥8,000 (premium mixing with priority delivery) - MOST POPULAR

**Options:**
- Video encoding (+¥1,000)
- Consultation (FREE)

## Contact & SNS

- Google Forms contact button
- X (Twitter), Instagram, TikTok, YouTube links with hover glow effects
- TikTok hover: cyan glow (special case for black icon)
- Others: match brand color on hover

## Animation Patterns

### Framer Motion useInView
All sections except Hero use `useInView` hook with `{ once: true, margin: "-100px" }` for scroll-triggered animations.

### Typical Section Animation:
```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
  transition={{ duration: 0.8 }}
>
```

### Hover Effects:
- Scale: 1.05-1.2
- Spring transitions (stiffness: 400, damping: 17)
- Box-shadow glow (20px-40px blur)

## Common Patterns & Pitfalls

### Modal Centering
✅ **Correct:** Nested structure with flexbox
```jsx
<div className="modal-overlay" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
  <div className="modal-content" style={{ width: '90%', maxWidth: '700px' }}>
```

❌ **Wrong:** Sibling structure
```jsx
<div className="modal-overlay" />
<div className="modal-content" />
```

❌ **Wrong:** Conflicting positioning
```css
.modal-overlay { padding: 0 5%; }  /* Breaks centering */
.modal-content { margin: 0 auto; } /* Conflicts with flexbox */
```

### Scroll Behavior
✅ **Correct:** Smooth scroll only
```css
html {
  scroll-behavior: smooth;
}
```

❌ **Wrong:** Snap scrolling causes jerky behavior
```css
html {
  scroll-snap-type: y mandatory; /* Causes unwanted stops */
}
```

### Video Control
✅ **Correct:** Timer-based with ref management
```jsx
const currentIndexRef = useRef(0);
video1.src = videos[0]; // Set via ref, not JSX
setTimeout(() => { /* control video */ }, 4500);
```

❌ **Wrong:** State-based src or duration events
```jsx
<video src={videos[currentIndex]} /> {/* Re-renders break playback */}
video.addEventListener('ended', () => { /* unreliable */ });
video.load(); // Interrupts play() requests
```

### Framer Motion Opacity
✅ **Correct:** Control via animate prop
```jsx
<motion.div animate={{ opacity: 0.5 }} />
```

❌ **Wrong:** CSS opacity (will be overridden)
```css
.element { opacity: 0.5; }
```

### Framer Motion Transition Props
✅ **Correct:** Single consolidated transition object
```jsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
  transition={{
    duration: 0.6,
    delay: 0.2,
    type: "spring",
    stiffness: 400,
    damping: 17
  }}
/>
```

❌ **Wrong:** Duplicate transition attributes
```jsx
<motion.div
  transition={{ duration: 0.6 }}
  transition={{ type: "spring", stiffness: 400 }}  {/* Second prop overwrites first */}
/>
```

## Z-index Layering

- Video background: z-index 0
- Video overlay: z-index 1
- Content: z-index 2
- Modal overlay: z-index 1000
- Modal content: z-index 1001

## Character Encoding

**Critical:** All Japanese text files must use UTF-8 encoding. If FAQ or other Japanese content appears garbled, the file has character encoding corruption and must be rewritten with proper UTF-8.

## Development History

Recent modifications:
- **修正6:** Removed hero section audio wave and ellipse dividers, moved logo from top-right to top-left, added modal system, fixed modal centering, removed scroll-snap-type, reduced Pricing spacing
- **2025-01 (Initial):** Completely rebuilt Hero video playback logic with ref-based src management to eliminate AbortError interruptions
- **2025-01-09 (Critical Fix):** Fixed Hero video loop 2nd cycle failure by introducing `showVideo1Ref` for synchronous state tracking and separate current/next index management. Added smooth scroll from Hero "Get Started" button to About section. Raised modal buttons by 25px. Cleaned up FAQ subtitle (removed asterisks, applied neon color).
- **2025-10-10 (Build Warning Fix):** Fixed duplicate `transition` attribute in Pricing.jsx pricing cards by consolidating initial animation and hover spring settings into single transition object.

Final design optimized for rock/electronic music aesthetic with professional, modern feel.

## Key Features Added (2025-01-09)

1. **Hero Button Scroll Integration:** "Get Started" button now smoothly scrolls to About section using `scrollIntoView({ behavior: 'smooth' })`
2. **Video Loop Fix:** Resolved fatal 2nd cycle stopping issue with proper state synchronization
3. **UI Polish:** Modal button repositioning (+25px), FAQ subtitle cleanup, neon color consistency
