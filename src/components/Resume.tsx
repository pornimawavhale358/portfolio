import { motion } from 'framer-motion';
import { HiDownload, HiDocumentText, HiEye } from 'react-icons/hi';
import SectionWrapper, { itemVariants } from './SectionWrapper';

export default function Resume() {
  return (
    <SectionWrapper id="resume" dark>
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        My Resume
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        Download My <span className="gradient-text">Resume</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Get a comprehensive overview of my skills, education, and project experience.
      </motion.p>

      <motion.div
        className="max-w-lg mx-auto"
        variants={itemVariants}
      >
        <div className="glass-card p-8 text-center group relative overflow-hidden">
          {/* Decorative Background */}
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
            style={{
              background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
            }}
          />
          <div
            className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10"
            style={{
              background: 'linear-gradient(135deg, var(--gradient-end), var(--gradient-start))',
            }}
          />

          <div className="relative z-10">
            {/* Resume Icon */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                color: 'white',
              }}
            >
              <HiDocumentText size={36} />
            </div>

            <h3
              className="text-xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              Pornima Wavhale
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
              Computer Engineering Student · RIT Polytechnic
            </p>

            {/* Resume Highlights */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Languages', value: '4+' },
                { label: 'Projects', value: '2+' },
                { label: 'Certificates', value: '3' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-2xl font-bold gradient-text"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#" className="btn-gradient justify-center">
                <HiDownload size={18} />
                Download PDF
              </a>
              <a href="#" className="btn-outline justify-center">
                <HiEye size={18} />
                Preview Resume
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
