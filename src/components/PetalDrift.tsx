import { useReducedMotion } from 'framer-motion';

const PETALS = [
  { left: '6%', size: 12, delay: '0s', duration: '11s', color: '#F9A8D4', rot: '25deg' },
  { left: '16%', size: 9, delay: '2.4s', duration: '13s', color: '#FDA4AF', rot: '-40deg' },
  { left: '28%', size: 11, delay: '4.1s', duration: '12s', color: '#FBCFE8', rot: '55deg' },
  { left: '42%', size: 10, delay: '1.2s', duration: '14s', color: '#FECDD3', rot: '-20deg' },
  { left: '57%', size: 13, delay: '3.6s', duration: '11.5s', color: '#F9A8D4', rot: '70deg' },
  { left: '69%', size: 9, delay: '0.8s', duration: '13.5s', color: '#FDE68A', rot: '-55deg' },
  { left: '79%', size: 11, delay: '5.2s', duration: '12.5s', color: '#FDA4AF', rot: '35deg' },
  { left: '91%', size: 10, delay: '2.0s', duration: '10.5s', color: '#FBCFE8', rot: '-30deg' },
  { left: '34%', size: 8, delay: '6.5s', duration: '15s', color: '#C4B5FD', rot: '18deg' },
  { left: '84%', size: 12, delay: '4.8s', duration: '14.5s', color: '#FECDD3', rot: '-65deg' },
] as const;

export function PetalDrift() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="petal-fall absolute -top-6 opacity-80"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.65}px`,
            background: petal.color,
            borderRadius: '80% 10% 80% 10%',
            boxShadow: `0 2px 6px -1px ${petal.color}`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            transform: `rotate(${petal.rot})`,
          }}
        />
      ))}
    </div>
  );
}
