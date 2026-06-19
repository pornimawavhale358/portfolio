import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiFingerPrint, HiMail } from 'react-icons/hi';
import SectionWrapper, { itemVariants } from './SectionWrapper';
import { PROJECTS } from '../data/constants';
import type { ReactNode } from 'react';

const projectIcons: Record<string, ReactNode> = {
  'Biometric Attendance System': <HiFingerPrint size={40} />,
  'Smart Mail Filter': <HiMail size={40} />,
};

const projectGradients = [
  { from: '#3b82f6', to: '#8b5cf6' },
  { from: '#8b5cf6', to: '#ec4899' },
];

export default function Projects() {
  return (
    <SectionWrapper id="projects" dark>
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        What I&apos;ve Built
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        My <span className="gradient-text">Projects</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Real-world projects that showcase my problem-solving abilities and technical skills.
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            className="glass-card overflow-hidden group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Project Image Placeholder */}
            <div
              className="relative h-48 flex items-center justify-center overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${projectGradients[i].from}, ${projectGradients[i].to})`,
              }}
            >
              <motion.div
                className="text-white opacity-90"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                {projectIcons[project.title]}
              </motion.div>
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full border border-white/20" />
              <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border border-white/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-white/10" />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                {project.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-4">
                <h4
                  className="text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  Key Features
                </h4>
                <ul className="space-y-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm flex items-start gap-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${projectGradients[i].from}, ${projectGradients[i].to})`,
                        }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a
                  href={project.github}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <FaGithub size={16} />
                  GitHub
                </a>
                <a
                  href={project.demo}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(135deg, ${projectGradients[i].from}, ${projectGradients[i].to})`,
                  }}
                >
                  <FaExternalLinkAlt size={14} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
