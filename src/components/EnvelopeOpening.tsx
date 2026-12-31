import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { reception, wedding } from '../config';
import { currentGuest } from '../guest';
import { FloatingPetals } from './FloatingPetals';

interface EnvelopeOpeningProps {
  onComplete: () => void;
  onMusicStart?: () => void;
}

/** Seconds after the seal is tapped. */
const CARD_RISES = 1.2;
const CARD_CENTRES = 2.4;
const FADE_OUT = 6.2;
const DONE = 7;

const burstPetals = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const distance = 150 + (i % 4) * 55;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 60,
    rotate: (i % 2 ? 1 : -1) * (180 + i * 14),
    size: 12 + (i % 3) * 5,
    color: ['#F29CB7', '#E2799B', '#F7BFD0', '#D85C88'][i % 4],
  };
});

const flapShape = 'polygon(0 0, 100% 0, 50% 100%)';

export function EnvelopeOpening({ onComplete, onMusicStart }: EnvelopeOpeningProps) {
  const [opened, setOpened] = useState(false);
  const [cardOut, setCardOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!opened) return;
    const timers = [
      setTimeout(() => setCardOut(true), CARD_CENTRES * 1000),
      setTimeout(() => onCompleteRef.current(), DONE * 1000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [opened]);

  const open = () => {
    if (opened) return;
    setOpened(true);
    // Called straight from the tap, because browsers block music that starts any later.
    onMusicStart?.();
  };

  return (
    <div
      className="relative h-screen h-[100svh] overflow-hidden flex items-center justify-center"
      style={{ background: 'radial-gradient(circle at 50% 35%, #FFF8FA 0%, #FFE3EB 50%, #F8BFD0 100%)' }}
    >
      <FloatingPetals />

      <motion.div
        className="absolute top-[6%] inset-x-0 px-6 text-center z-10"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: opened ? 0 : 1, y: 0 }}
        transition={{ duration: opened ? 0.4 : 1 }}
      >
        <p className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.35em] text-brand-beige-deep mb-2">
          A special invitation for
        </p>
        <p className="font-serif italic font-semibold text-2xl sm:text-3xl text-brand-mocha [overflow-wrap:anywhere]">
          {currentGuest || 'You'}
        </p>
      </motion.div>

      {/* Envelope: every size inside is relative to its width (cqw). */}
      <div
        className="relative z-20"
        style={{ width: 'min(82vw, 350px, 52svh)', aspectRatio: '5 / 6', containerType: 'inline-size' }}
      >
        <motion.div
          className="absolute inset-0"
          animate={cardOut ? { y: '60%', opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          {/* Inside of the envelope */}
          <div className="absolute inset-0 rounded-[3cqw] bg-[#D9708F] shadow-[0_30px_60px_rgba(181,56,106,0.35)]" />

          {/* Flap; drops behind the card once it has swung past upright */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[52%] origin-top"
            style={{
              transformStyle: 'preserve-3d',
              transformPerspective: 1100,
              zIndex: opened ? 0 : 30,
              transition: 'z-index 0s 0.8s',
            }}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: opened ? 180 : 0 }}
            transition={{ delay: 0.35, duration: 0.95, ease: [0.45, 0, 0.3, 1] }}
          >
            <div className="absolute inset-0 [backface-visibility:hidden]">
              <div className="absolute inset-0 translate-y-[1.6cqw] bg-[#B5386A]/25 blur-[1.5cqw]" style={{ clipPath: flapShape }} />
              <div className="absolute inset-0 bg-[#F0A3B9]" style={{ clipPath: flapShape }} />
              <div
                className="absolute inset-0 -translate-y-[1cqw] bg-gradient-to-b from-[#FBD0DC] to-[#F6B3C6]"
                style={{ clipPath: flapShape }}
              />
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#D9708F] to-[#E88FA9] [backface-visibility:hidden]"
              style={{ clipPath: flapShape, transform: 'rotateX(180deg) scaleY(-1)' }}
            />
          </motion.div>

          {/* Front pocket */}
          <svg
            viewBox="0 0 500 600"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full rounded-[3cqw] z-20 pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pocket" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FCDCE5" />
                <stop offset="1" stopColor="#F6B7C9" />
              </linearGradient>
            </defs>
            <path d="M0 0 L265 330 L0 600Z" fill="#F9C6D4" />
            <path d="M500 0 L235 330 L500 600Z" fill="#F9C6D4" />
            <path d="M0 600 L228 306 Q250 282 272 306 L500 600Z" fill="url(#pocket)" stroke="#EE9FB6" strokeWidth="2" />
          </svg>
        </motion.div>

        {/* Invitation card: rises out of the pocket, then settles in front */}
        <motion.div
          className="absolute inset-x-[4%] inset-y-[3%]"
          style={{ zIndex: cardOut ? 40 : 10 }}
          initial={{ y: 0, scale: 0.96, opacity: 0 }}
          animate={
            cardOut
              ? { y: 0, scale: 1.12, opacity: 1 }
              : opened
                ? { y: '-62%', scale: 0.96, opacity: 1 }
                : { y: 0, scale: 0.96, opacity: 0 }
          }
          transition={
            cardOut
              ? { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
              : { delay: CARD_RISES, duration: 1.1, ease: 'easeInOut', opacity: { delay: 0.4, duration: 0 } }
          }
        >
          <div className="absolute inset-0 rounded-[2.5cqw] bg-gradient-to-b from-white to-[#FFF1F5] shadow-[0_12px_40px_rgba(181,56,106,0.28)]" />
          <div className="absolute inset-[3cqw] rounded-[1.5cqw] border border-brand-beige/70" />
          <div className="relative h-full px-[7cqw] flex flex-col items-center justify-center text-center text-brand-mocha">
            <p className="font-sans uppercase tracking-[0.2em] text-[2.8cqw] text-brand-beige-deep mb-[4cqw]">
              {reception.title}
            </p>
            <p className="font-display text-[14cqw] leading-none">{wedding.bride}</p>
            <p className="font-display text-[10cqw] leading-tight text-brand-beige-deep">&amp;</p>
            <p className="font-display text-[14cqw] leading-none">{wedding.groom}</p>
            <div className="w-[24cqw] h-px bg-brand-beige my-[5cqw]" />
            <p className="font-serif font-semibold text-[5.2cqw]">{wedding.dateText.full}</p>
            <p className="font-serif text-[4.8cqw]">{reception.time}</p>
            <p className="font-serif italic text-[4.6cqw] leading-snug mt-[2.5cqw]">
              {reception.venue}, {reception.area}
            </p>
          </div>
        </motion.div>

        {/* Petals released when the seal breaks */}
        {opened && (
          <div className="absolute left-1/2 top-1/2 z-50 pointer-events-none" aria-hidden="true">
            {burstPetals.map((petal, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 24 24"
                width={petal.size}
                height={petal.size}
                className="absolute"
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: petal.x, y: petal.y, scale: 1, rotate: petal.rotate, opacity: 0 }}
                transition={{ duration: 2.2, delay: 0.15, ease: 'easeOut', opacity: { delay: 1.1, duration: 1.2 } }}
              >
                <path d="M12 2C5 7 4 16 12 22C20 16 19 7 12 2Z" fill={petal.color} />
              </motion.svg>
            ))}
          </div>
        )}

        {/* Wax seal */}
        <motion.button
          type="button"
          onClick={open}
          disabled={opened}
          aria-label="Open the invitation"
          className="absolute left-1/2 top-[51%] w-[25cqw] h-[25cqw] -ml-[12.5cqw] -mt-[12.5cqw] z-50 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-beige-deep disabled:pointer-events-none"
          animate={opened ? { scale: 1.5, opacity: 0 } : { scale: [1, 1.06, 1], opacity: 1 }}
          transition={opened ? { duration: 0.45 } : { scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_5px_8px_rgba(110,25,60,0.45)]" aria-hidden="true">
            <defs>
              <radialGradient id="wax" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#E0749A" />
                <stop offset="0.55" stopColor="#B5386A" />
                <stop offset="1" stopColor="#8A2350" />
              </radialGradient>
            </defs>
            <path
              d="M50 3C61 1 68 8 77 12C88 17 95 25 95 37C95 46 99 53 96 63C92 75 84 81 75 89C66 97 56 95 46 97C34 98 26 91 17 84C7 76 5 66 4 55C3 44 4 34 11 24C19 13 36 5 50 3Z"
              fill="url(#wax)"
            />
            <circle cx="50" cy="50" r="34" fill="none" stroke="#7D1F48" strokeOpacity="0.55" strokeWidth="2.5" />
            <circle cx="50" cy="51" r="34" fill="none" stroke="#F3A9C1" strokeOpacity="0.5" strokeWidth="1" />
            <text x="50" y="57" textAnchor="middle" fontSize="19" fill="#FFE3EB" style={{ fontFamily: 'var(--font-display)' }}>
              {wedding.bride[0]}&amp;{wedding.groom[0]}
            </text>
          </svg>
        </motion.button>
      </div>

      <motion.p
        className="absolute bottom-[7%] inset-x-0 text-center z-10 font-sans text-[11px] sm:text-xs uppercase tracking-[0.3em] text-brand-beige-deep"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: 0.6, delay: opened ? 0 : 0.8 }}
      >
        Tap the seal to open
      </motion.p>

      {/* Fades into the invitation */}
      <motion.div
        className="absolute inset-0 z-[60] bg-brand-ivory pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ delay: opened ? FADE_OUT : 0, duration: DONE - FADE_OUT }}
      />
    </div>
  );
}
