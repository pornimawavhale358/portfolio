import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, staggerChildren: 0.15 },
  },
};

export default function SectionWrapper({ id, children, className = '', dark = false }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={`relative overflow-hidden ${dark ? 'bg-[var(--bg-secondary)]' : 'bg-[var(--bg-primary)]'} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={sectionVariants}
    >
      <div className="section-container relative z-10">{children}</div>
    </motion.section>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
} as const;
