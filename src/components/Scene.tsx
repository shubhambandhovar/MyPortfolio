import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTrackProgress } from '../hooks/sectionProgress';

/**
 * A section of the series. Fades softly in without applying transform/overflow-clip
 * to sticky horizontal sections (which would break CSS position: sticky).
 */
export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);
  const isStickySection = id === 'originals';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.65'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  if (isStickySection) {
    return (
      <section id={id} ref={ref} className={`relative scroll-mt-16 ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <motion.section id={id} ref={ref} style={{ opacity }} className={`relative scroll-mt-16 overflow-x-clip py-16 sm:py-24 ${className}`}>
      {children}
    </motion.section>
  );
}
