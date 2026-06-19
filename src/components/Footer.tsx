import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { HiMail, HiChevronUp } from 'react-icons/hi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
      }}
    >
      {/* Back to Top Button */}
      <div className="flex justify-center -mt-6 mb-8 relative z-10">
        <motion.button
          onClick={scrollToTop}
          className="p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          style={{
            background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
            color: 'white',
          }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll to top"
        >
          <HiChevronUp size={24} />
        </motion.button>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-xl font-bold inline-flex items-center gap-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="gradient-text">&lt;</span>
              <span style={{ color: 'var(--text-primary)' }}>Pornima</span>
              <span className="gradient-text">/&gt;</span>
            </a>
            <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>
              Computer Engineering Student
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center gap-6">
            {['About', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: 'var(--text-tertiary)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gradient-start)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-tertiary)')}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-end gap-3">
            {[
              { icon: <FaGithub size={18} />, href: '#', label: 'GitHub' },
              { icon: <FaLinkedin size={18} />, href: '#', label: 'LinkedIn' },
              { icon: <HiMail size={18} />, href: 'mailto:pornima.wavhale@email.com', label: 'Email' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl transition-all duration-300 hover:scale-110"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-6" style={{ borderTop: '1px solid var(--border-color)' }} />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm flex items-center justify-center gap-1" style={{ color: 'var(--text-tertiary)' }}>
            © {new Date().getFullYear()} Pornima Wavhale. Made with
            <FaHeart size={12} className="text-red-500" />
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
