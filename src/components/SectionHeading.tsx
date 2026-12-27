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
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#7C3AED]/15 bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#4338CA] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="font-semibold text-[#2563EB]">{index}</span>
        <span className="h-1 w-1 rounded-full bg-[#EC4899]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A]">
        {title}{' '}
        {accentWord && <span className="accent-gradient-text">{accentWord}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#475569]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
