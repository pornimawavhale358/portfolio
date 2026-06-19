import { motion } from 'framer-motion';
import { FaCode, FaLightbulb, FaUsers, FaRocket } from 'react-icons/fa';
import SectionWrapper, { itemVariants } from './SectionWrapper';

const highlights = [
  {
    icon: <FaCode size={24} />,
    title: 'Passionate Coder',
    text: 'Deep interest in writing clean, efficient code across multiple programming languages.',
  },
  {
    icon: <FaLightbulb size={24} />,
    title: 'Problem Solver',
    text: 'Strong analytical thinking and logical approach to tackling complex challenges.',
  },
  {
    icon: <FaUsers size={24} />,
    title: 'Team Player',
    text: 'Excellent collaboration and communication skills honed through academic projects.',
  },
  {
    icon: <FaRocket size={24} />,
    title: 'Quick Learner',
    text: 'Always eager to explore new technologies and adapt to industry trends.',
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" dark>
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        Get To Know Me
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        About <span className="gradient-text">Me</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        A dedicated Computer Engineering student with a passion for building
        meaningful software and continuous self-improvement.
      </motion.p>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Bio */}
        <motion.div variants={itemVariants}>
          <div
            className="glass-card p-8"
            style={{ cursor: 'default' }}
          >
            <h3
              className="text-xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              Who I Am
            </h3>
            <div className="space-y-4" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              <p>
                I am <strong style={{ color: 'var(--text-primary)' }}>Pornima Babasaheb Wavhale</strong>,
                a Computer Engineering student at{' '}
                <strong style={{ color: 'var(--text-primary)' }}>RIT Polytechnic (RITP)</strong>.
                My journey in technology began with a curiosity to understand how software shapes the
                world around us.
              </p>
              <p>
                With proficiency in <strong style={{ color: 'var(--text-primary)' }}>Java, C, C++, and Python</strong>,
                I have built projects ranging from biometric attendance systems to smart email filters.
                I believe in writing code that solves real problems and makes a difference.
              </p>
              <p>
                I am driven by a continuous learning mindset, always exploring new frameworks,
                algorithms, and development practices to grow as a software professional. My goal is
                to contribute to innovative projects and build a career in software development.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Highlight Cards */}
        <motion.div className="grid grid-cols-2 gap-4" variants={itemVariants}>
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card p-5 text-center group"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              custom={i}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  color: 'white',
                }}
              >
                {item.icon}
              </div>
              <h4
                className="text-sm font-bold mb-1"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                {item.title}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
