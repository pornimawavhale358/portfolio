import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from './SectionWrapper';
import { ACHIEVEMENTS } from '../data/constants';

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        Highlights
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        My <span className="gradient-text">Achievements</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Key milestones and accomplishments in my academic and professional journey.
      </motion.p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {ACHIEVEMENTS.map((item, i) => (
          <motion.div
            key={item.title}
            className="glass-card p-6 text-center group cursor-default relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ scale: 1.05, y: -6 }}
          >
            {/* Background number */}
            <span
              className="absolute -top-2 -right-2 text-7xl font-black opacity-5 select-none"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="text-4xl mb-4">{item.icon}</div>
            <h3
              className="text-base font-bold mb-2"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
