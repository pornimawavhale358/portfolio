import { motion } from 'framer-motion';
import { FaJava, FaPython } from 'react-icons/fa';
import { SiCplusplus, SiC } from 'react-icons/si';
import {
  HiCode,
  HiDatabase,
  HiCog,
  HiUsers,
  HiChat,
  HiStar,
  HiClock,
  HiLightningBolt,
  HiGlobe,
  HiPuzzle,
} from 'react-icons/hi';
import { FaGitAlt } from 'react-icons/fa';
import SectionWrapper, { itemVariants } from './SectionWrapper';
import { PROGRAMMING_SKILLS, TECHNICAL_SKILLS, SOFT_SKILLS } from '../data/constants';
import type { ReactNode } from 'react';

const langIcons: Record<string, ReactNode> = {
  Java: <FaJava size={28} />,
  C: <SiC size={28} />,
  'C++': <SiCplusplus size={28} />,
  Python: <FaPython size={28} />,
};

const techIcons: Record<string, ReactNode> = {
  'Object-Oriented Programming': <HiCode size={20} />,
  'Data Structures Basics': <HiPuzzle size={20} />,
  'Database Fundamentals': <HiDatabase size={20} />,
  'Git & GitHub': <FaGitAlt size={20} />,
  'Basic Web Development': <HiGlobe size={20} />,
  'Software Development Lifecycle': <HiCog size={20} />,
};

const softIcons: Record<string, ReactNode> = {
  Teamwork: <HiUsers size={20} />,
  Communication: <HiChat size={20} />,
  Leadership: <HiStar size={20} />,
  'Time Management': <HiClock size={20} />,
  'Problem Solving': <HiLightningBolt size={20} />,
  'Quick Learning': <HiLightningBolt size={20} />,
};

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        What I Know
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        My <span className="gradient-text">Skills</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        A blend of programming expertise, technical knowledge, and professional soft skills.
      </motion.p>

      {/* Programming Languages */}
      <motion.div className="mb-12" variants={itemVariants}>
        <h3
          className="text-lg font-bold mb-6 text-center"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
        >
          Programming Languages
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PROGRAMMING_SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="glass-card p-6 text-center group cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  color: 'white',
                }}
              >
                {langIcons[skill.name]}
              </div>
              <h4
                className="font-bold mb-3"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                {skill.name}
              </h4>
              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                />
              </div>
              <p className="text-xs mt-2 font-medium" style={{ color: 'var(--text-tertiary)' }}>
                {skill.level}%
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Technical Skills */}
      <motion.div className="mb-12" variants={itemVariants}>
        <h3
          className="text-lg font-bold mb-6 text-center"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
        >
          Technical Skills
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {TECHNICAL_SKILLS.map((skill, i) => (
            <motion.div
              key={skill}
              className="glass-card p-4 flex items-center gap-3 group cursor-default"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  color: 'white',
                }}
              >
                {techIcons[skill] || <HiCode size={20} />}
              </div>
              <span
                className="text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Soft Skills */}
      <motion.div variants={itemVariants}>
        <h3
          className="text-lg font-bold mb-6 text-center"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
        >
          Soft Skills
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {SOFT_SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="glass-card p-4 text-center group cursor-default"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.08, y: -4 }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 transition-transform group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  color: 'white',
                }}
              >
                {softIcons[skill.name] || <HiStar size={20} />}
              </div>
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {skill.name}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
