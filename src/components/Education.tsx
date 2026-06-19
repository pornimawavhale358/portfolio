import { motion } from 'framer-motion';
import { HiAcademicCap, HiLocationMarker, HiBookOpen } from 'react-icons/hi';
import SectionWrapper, { itemVariants } from './SectionWrapper';

export default function Education() {
  return (
    <SectionWrapper id="education" dark>
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        My Academic Journey
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        <span className="gradient-text">Education</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Building a strong academic foundation in computer engineering.
      </motion.p>

      <motion.div
        className="max-w-2xl mx-auto"
        variants={itemVariants}
      >
        {/* Timeline Line */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-0.5"
            style={{
              background: 'linear-gradient(180deg, var(--gradient-start), var(--gradient-end))',
            }}
          />

          {/* Education Card */}
          <motion.div
            className="relative pl-20 pb-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Timeline Dot */}
            <div
              className="absolute left-5 top-6 w-7 h-7 rounded-full flex items-center justify-center z-10"
              style={{
                background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
              }}
            >
              <HiAcademicCap size={14} className="text-white" />
            </div>

            <div className="glass-card p-8 group">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                    style={{
                      background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                      color: 'white',
                    }}
                  >
                    Currently Pursuing
                  </span>
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
                  >
                    Diploma in Computer Engineering
                  </h3>
                </div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                    color: 'white',
                  }}
                >
                  <HiAcademicCap size={28} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <HiLocationMarker size={16} style={{ color: 'var(--gradient-start)' }} />
                  <span className="text-sm font-medium">RIT Polytechnic (RITP)</span>
                </div>
                <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <HiBookOpen size={16} style={{ color: 'var(--gradient-start)' }} />
                  <span className="text-sm font-medium">Branch: Computer Engineering</span>
                </div>
              </div>

              <div
                className="mt-6 pt-4"
                style={{ borderTop: '1px solid var(--border-color)' }}
              >
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
                  Pursuing a comprehensive diploma covering programming fundamentals, data
                  structures, database management, and software engineering practices. Actively
                  participating in academic projects and building real-world applications.
                </p>
              </div>

              {/* Coursework Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {['Data Structures', 'OOP', 'DBMS', 'Software Engineering', 'Computer Networks'].map(
                  (course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {course}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* School placeholder */}
          <motion.div
            className="relative pl-20"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Timeline Dot */}
            <div
              className="absolute left-5 top-6 w-7 h-7 rounded-full flex items-center justify-center z-10"
              style={{
                background: 'var(--bg-card)',
                border: '2px solid var(--gradient-start)',
              }}
            >
              <HiBookOpen size={12} style={{ color: 'var(--gradient-start)' }} />
            </div>

            <div className="glass-card p-6 group">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                Completed
              </span>
              <h3
                className="text-lg font-bold mb-1"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                Secondary School Education
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                Completed secondary education with a focus on Science and Mathematics,
                building a strong foundation for engineering studies.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
