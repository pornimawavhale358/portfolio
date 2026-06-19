import { motion } from 'framer-motion';
import { HiDownload, HiMail } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Animated Background Blobs */}
      <div
        className="blob animate-blob w-[500px] h-[500px] -top-20 -left-20"
        style={{ background: 'var(--gradient-start)' }}
      />
      <div
        className="blob animate-blob w-[400px] h-[400px] top-1/2 right-0"
        style={{ background: 'var(--gradient-end)', animationDelay: '4s' }}
      />
      <div
        className="blob animate-blob w-[300px] h-[300px] bottom-0 left-1/3"
        style={{ background: 'var(--gradient-start)', animationDelay: '8s' }}
      />

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.p
              className="text-sm sm:text-base font-semibold tracking-wider uppercase mb-4"
              style={{ color: 'var(--gradient-start)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              👋 Hello, I&apos;m
            </motion.p>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Pornima
              <br />
              <span className="gradient-text">Wavhale</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl font-medium mb-4"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Computer Engineering Student | Aspiring Software Developer
            </motion.p>

            <motion.p
              className="text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
              style={{ color: 'var(--text-tertiary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              A passionate Computer Engineering student at RIT Polytechnic with strong
              skills in Java, C, C++, and Python. Eager to build innovative software
              solutions and grow as a professional developer.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a href="#resume" className="btn-gradient">
                <HiDownload size={18} />
                Download Resume
              </a>
              <a href="#contact" className="btn-outline">
                <HiMail size={18} />
                Contact Me
              </a>
            </motion.div>

            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
                aria-label="GitHub profile"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
                aria-label="LinkedIn profile"
              >
                <FaLinkedin size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Avatar */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative">
              {/* Glow Ring */}
              <div
                className="absolute -inset-4 rounded-full opacity-20 animate-pulse-glow"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                }}
              />
              {/* Avatar Container */}
              <div
                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full animate-float overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  padding: '4px',
                }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{ background: 'var(--bg-primary)' }}
                >
                  <div className="text-center">
                    <span
                      className="text-6xl sm:text-7xl lg:text-8xl font-bold gradient-text"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      PW
                    </span>
                    <p
                      className="text-xs mt-2 font-medium tracking-widest uppercase"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      Portfolio
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              <motion.div
                className="absolute -right-2 top-8 glass-card px-3 py-2 text-sm font-semibold"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ color: 'var(--text-primary)' }}
              >
                🎓 RITP
              </motion.div>
              <motion.div
                className="absolute -left-4 bottom-16 glass-card px-3 py-2 text-sm font-semibold"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                style={{ color: 'var(--text-primary)' }}
              >
                💻 Developer
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
