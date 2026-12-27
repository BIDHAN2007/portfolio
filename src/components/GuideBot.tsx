import { motion, useReducedMotion } from 'framer-motion';

export type BotPose =
  | 'wave'
  | 'present-right'
  | 'present-left'
  | 'door-right'
  | 'door-left'
  | 'walk'
  | 'climb'
  | 'both-open'
  | 'goodbye';

interface GuideBotProps {
  pose: BotPose;
  speech?: string;
  facing?: 'left' | 'right' | 'front';
  className?: string;
  bubbleSide?: 'right' | 'left' | 'top';
}

export function GuideBot({
  pose,
  speech,
  facing = 'front',
  className = '',
  bubbleSide = 'top',
}: GuideBotProps) {
  const prefersReduced = useReducedMotion();

  const leftArmRotate =
    pose === 'present-left'
      ? 68
      : pose === 'door-left'
        ? 48
        : pose === 'both-open'
          ? 56
          : pose === 'wave' || pose === 'goodbye'
            ? 14
            : pose === 'walk'
              ? 18
              : pose === 'climb'
                ? 28
                : 10;

  const rightArmRotate =
    pose === 'wave' || pose === 'goodbye'
      ? -138
      : pose === 'present-right'
        ? -68
        : pose === 'door-right'
          ? -52
          : pose === 'both-open'
            ? -56
            : pose === 'walk'
              ? -18
              : pose === 'climb'
                ? -46
                : -10;

  const headShiftX = facing === 'left' ? -4 : facing === 'right' ? 4 : 0;
  const eyeShiftX = facing === 'left' ? -3 : facing === 'right' ? 3 : 0;
  const isWaving = (pose === 'wave' || pose === 'goodbye') && !prefersReduced;
  const isHappy = pose === 'wave' || pose === 'goodbye' || pose === 'both-open';
  const isWalking = pose === 'walk' || pose === 'climb';

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {/* Sleek Floating Speech Bubble */}
      {speech && (
        <motion.div
          key={speech}
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none z-30 max-w-[230px] rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2 text-left text-[12px] font-medium leading-[1.42] text-[#0F172A] shadow-[0_14px_32px_-12px_rgba(15,23,42,0.22)] backdrop-blur-md sm:max-w-[260px] sm:text-[12.5px] ${
            bubbleSide === 'right'
              ? 'absolute -top-4 left-[92%] ml-2 w-[220px]'
              : bubbleSide === 'left'
                ? 'absolute -top-4 right-[92%] mr-2 w-[220px]'
                : 'mb-2.5 text-center'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#7C3AED]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
            <span>Guide Bot</span>
          </span>
          <p className="mt-0.5 text-[#1E293B]">{speech}</p>
        </motion.div>
      )}

      {/* Grounded Contact Shadow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scaleX: isWalking ? [0.92, 1.06, 0.92] : [1, 0.88, 1], opacity: [0.28, 0.18, 0.28] }
        }
        transition={{ duration: isWalking ? 0.85 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-1 h-3.5 w-20 rounded-full bg-slate-900/25 blur-[4px]"
      />

      {/* Articulated Glossy Modern Bot */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                y: isWalking ? [0, -7, 0] : [0, -9, 0],
                rotate: pose === 'climb' ? -8 : pose === 'present-right' ? 2 : pose === 'present-left' ? -2 : 0,
              }
        }
        transition={{
          y: { duration: isWalking ? 0.65 : 2.6, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        }}
        className="relative h-[168px] w-[132px] sm:h-[196px] sm:w-[152px]"
      >
        <svg viewBox="0 0 160 210" className="h-full w-full overflow-visible drop-shadow-[0_18px_22px_rgba(37,99,235,0.22)]">
          <defs>
            <linearGradient id="botShell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="botVisor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="55%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="botAccent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="52%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="botGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft hover thruster glow */}
          <ellipse cx="80" cy="186" rx="18" ry="12" fill="url(#botGlow)" opacity="0.55" />

          {/* LEFT ARM (viewer's left) */}
          <motion.g
            style={{ originX: '44px', originY: '112px' }}
            animate={{ rotate: leftArmRotate }}
            transition={{ type: 'spring', stiffness: 190, damping: 18 }}
          >
            <rect x="26" y="106" width="18" height="44" rx="9" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="35" cy="112" r="5" fill="url(#botAccent)" />
            {/* Open welcoming hand */}
            <circle cx="35" cy="154" r="9.5" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.4" />
            <rect x="28" y="158" width="4" height="8" rx="2" fill="#E2E8F0" />
            <rect x="33" y="159" width="4" height="9" rx="2" fill="#E2E8F0" />
            <rect x="38" y="157" width="4" height="7.5" rx="2" fill="#E2E8F0" />
          </motion.g>

          {/* RIGHT ARM (viewer's right — waves & presents!) */}
          <motion.g
            style={{ originX: '116px', originY: '112px' }}
            animate={
              isWaving
                ? { rotate: [rightArmRotate, rightArmRotate + 24, rightArmRotate - 16, rightArmRotate + 20, rightArmRotate] }
                : { rotate: rightArmRotate }
            }
            transition={
              isWaving
                ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                : { type: 'spring', stiffness: 190, damping: 18 }
            }
          >
            <rect x="116" y="106" width="18" height="44" rx="9" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="125" cy="112" r="5" fill="url(#botAccent)" />
            <circle cx="125" cy="154" r="9.5" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.4" />
            <rect x="118" y="157" width="4" height="7.5" rx="2" fill="#E2E8F0" />
            <rect x="123" y="159" width="4" height="9" rx="2" fill="#E2E8F0" />
            <rect x="128" y="158" width="4" height="8" rx="2" fill="#E2E8F0" />
          </motion.g>

          {/* TORSO */}
          <rect x="44" y="100" width="72" height="74" rx="28" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.6" />
          {/* Waist accent ring */}
          <path d="M53,162 Q80,174 107,162" stroke="url(#botAccent)" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Chest display core */}
          <rect x="61" y="116" width="38" height="24" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
          <motion.circle
            cx="80"
            cy="128"
            r="6"
            fill="url(#botAccent)"
            animate={prefersReduced ? undefined : { scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '80px', originY: '128px' }}
          />
          <circle cx="80" cy="128" r="2.2" fill="#FFFFFF" />

          {/* NECK */}
          <rect x="69" y="92" width="22" height="12" rx="4" fill="#94A3B8" />

          {/* HEAD */}
          <motion.g
            animate={{ x: headShiftX }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {/* Glowing antenna */}
            <line x1="80" y1="22" x2="80" y2="34" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <motion.circle
              cx="80"
              cy="17"
              r="6.5"
              fill="url(#botAccent)"
              animate={prefersReduced ? undefined : { opacity: [0.85, 1, 0.85], scale: [1, 1.15, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              style={{ originX: '80px', originY: '17px' }}
            />

            {/* Side ear pods */}
            <rect x="27" y="54" width="11" height="24" rx="5.5" fill="url(#botAccent)" />
            <rect x="122" y="54" width="11" height="24" rx="5.5" fill="url(#botAccent)" />

            {/* White porcelain head shell */}
            <rect x="36" y="32" width="88" height="64" rx="28" fill="url(#botShell)" stroke="#CBD5E1" strokeWidth="1.6" />
            {/* Gloss highlight */}
            <path d="M52,44 Q80,36 108,44" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />

            {/* Dark OLED visor */}
            <rect x="46" y="45" width="68" height="40" rx="16" fill="url(#botVisor)" />

            {/* Expressive Animated Eyes */}
            <motion.g
              animate={{ x: eyeShiftX }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            >
              {isHappy ? (
                <>
                  <path d="M60,65 Q66,57 72,65" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <path d="M88,65 Q94,57 100,65" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <motion.rect
                    x="60"
                    y="56"
                    width="11"
                    height="14"
                    rx="5.5"
                    fill="#38BDF8"
                    animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1] }}
                    transition={{ duration: 4.2, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
                    style={{ originX: '65.5px', originY: '63px' }}
                  />
                  <motion.rect
                    x="89"
                    y="56"
                    width="11"
                    height="14"
                    rx="5.5"
                    fill="#38BDF8"
                    animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.12, 1] }}
                    transition={{ duration: 4.2, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
                    style={{ originX: '94.5px', originY: '63px' }}
                  />
                </>
              )}

              {/* Cute glowing blush cheeks */}
              <ellipse cx="56" cy="72" rx="4.5" ry="2.2" fill="#F472B6" opacity="0.65" />
              <ellipse cx="104" cy="72" rx="4.5" ry="2.2" fill="#F472B6" opacity="0.65" />

              {/* Subtle smile */}
              <path
                d="M74,73 Q80,78 86,73"
                stroke="#A5F3FC"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
