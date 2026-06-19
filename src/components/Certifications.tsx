import { motion } from 'framer-motion';
import { FaJava, FaPython } from 'react-icons/fa';
import { SiC } from 'react-icons/si';
import { HiExternalLink, HiBadgeCheck } from 'react-icons/hi';
import SectionWrapper, { itemVariants } from './SectionWrapper';
import { CERTIFICATES } from '../data/constants';
import type { ReactNode } from 'react';

const certIcons: Record<string, ReactNode> = {
  c: <SiC size={32} />,
  java: <FaJava size={32} />,
  python: <FaPython size={32} />,
};

const certColors = [
  { from: '#3b82f6', to: '#06b6d4' },
  { from: '#f97316', to: '#ef4444' },
  { from: '#10b981', to: '#3b82f6' },
];

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        My Achievements
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        <span className="gradient-text">Certifications</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Professional programming certifications that validate my technical expertise.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {CERTIFICATES.map((cert, i) => (
          <motion.div
            key={cert.id}
            className="glass-card p-8 text-center group relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.03, y: -8 }}
          >
            {/* Background Accent */}
            <div
              className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${certColors[i].from}, ${certColors[i].to})`,
              }}
            />

            {/* Verified Badge */}
            <div className="absolute top-4 right-4">
              <HiBadgeCheck
                size={24}
                style={{ color: certColors[i].from }}
                className="transition-transform group-hover:scale-125"
              />
            </div>

            {/* Icon */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${certColors[i].from}, ${certColors[i].to})`,
                color: 'white',
              }}
            >
              {certIcons[cert.icon]}
            </div>

            <h3
              className="text-lg font-bold mb-2"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              {cert.title}
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
              {cert.issuer}
            </p>

            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${certColors[i].from}, ${certColors[i].to})`,
                color: 'white',
              }}
            >
              <HiExternalLink size={16} />
              View Certificate
            </button>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
