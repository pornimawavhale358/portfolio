import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiPaperAirplane,
} from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import SectionWrapper, { itemVariants } from './SectionWrapper';

interface FormState {
  name: string;
  email: string;
  message: string;
}

const contactInfo = [
  {
    icon: <HiMail size={22} />,
    label: 'Email',
    value: 'pornima.wavhale@email.com',
    href: 'mailto:pornima.wavhale@email.com',
  },
  {
    icon: <HiPhone size={22} />,
    label: 'Phone',
    value: '+91 XXXXX XXXXX',
    href: 'tel:+91XXXXXXXXXX',
  },
  {
    icon: <HiLocationMarker size={22} />,
    label: 'Location',
    value: 'Maharashtra, India',
    href: '#',
  },
];

const socialLinks = [
  { icon: <FaGithub size={20} />, label: 'GitHub', href: '#' },
  { icon: <FaLinkedin size={20} />, label: 'LinkedIn', href: '#' },
  { icon: <HiMail size={20} />, label: 'Email', href: 'mailto:pornima.wavhale@email.com' },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <SectionWrapper id="contact">
      <motion.p
        className="text-sm font-semibold tracking-wider uppercase text-center mb-2"
        style={{ color: 'var(--gradient-start)' }}
        variants={itemVariants}
      >
        Get In Touch
      </motion.p>
      <motion.h2 className="section-title" variants={itemVariants}>
        Contact <span className="gradient-text">Me</span>
      </motion.h2>
      <motion.p className="section-subtitle" variants={itemVariants}>
        Have a question or want to work together? Feel free to reach out!
      </motion.p>

      <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
        {/* Contact Info */}
        <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
          {/* Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                className="glass-card p-5 flex items-center gap-4 group block"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                    color: 'white',
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>
                    {info.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {info.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>
              Connect with me
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div className="lg:col-span-3" variants={itemVariants}>
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                className="form-input"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                className="form-input"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                className="form-input resize-none"
                placeholder="Write your message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <motion.button
              type="submit"
              className="btn-gradient w-full justify-center text-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? (
                <>✓ Message Sent!</>
              ) : (
                <>
                  <HiPaperAirplane size={18} className="rotate-90" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
