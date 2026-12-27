import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#93A3BC] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#60A5FA]">{index}</span>
        <span className="h-[1px] w-6 bg-white/15" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F6FB]">
        {title}{' '}
        {accentWord && <span className="accent-gradient-text">{accentWord}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#A5B0C5]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
