import React from 'react';
import {
  FaFacebookF,
  FaDribbble,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const Footer = () => {
  return (
    <footer
      id="intelhue-footer"
      className="relative overflow-hidden"
      style={{ background: '#1A3C34', color: '#F3F5F1' }}
    >
      {/* Top curved wave */}
      <div className="absolute inset-x-0 top-0">
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-full h-10"
          aria-hidden="true"
        >
          <path
            d="M0 40 C300 100 900 -20 1200 40 L1200 80 L0 80 Z"
            fill="#0f2b24"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-y-12 gap-x-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand */}
          <motion.div
            id="intelhue-footer-brand"
            className="flex flex-col gap-3"
            variants={fadeIn}
            custom={0}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex-shrink-0"></div>
              <div className="flex flex-col leading-tight">
                <div className="text-2xl font-bold flex">
                  <span style={{ color: '#9FC49F' }}>INTEL</span>
                  <span style={{ color: '#F3F5F1' }}>HUE</span>
                </div>
                <div className="text-[9px] tracking-wider uppercase mt-1">
                  Signal & Insight on AI + Tech
                </div>
              </div>
            </div>
            <p className="text-sm opacity-90 mt-1">
              Explore sharp insights and fresh takes on AI, cybersecurity, modern apps,
              and tech trends — all through the lens of Intelhue.
            </p>

            <div className="flex flex-wrap gap-2 mt-2">
              {['AI', 'TECH', 'FUTURE'].map((tag, index) => (
                <motion.span
                  key={tag}
                  className="text-[10px] font-semibold uppercase px-3 py-1 rounded-full"
                  style={{
                    background:
                      tag === 'AI'
                        ? '#4C8F5B'
                        : tag === 'TECH'
                        ? '#7BAE82'
                        : '#9FC49F',
                    color: '#1A3C34',
                    letterSpacing: 1,
                  }}
                  variants={fadeIn}
                  custom={index + 1}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Explore Links */}
          <motion.div
            id="intelhue-footer-links"
            className="flex flex-col gap-2 md:ml-16"
            variants={fadeIn}
            custom={1}
          >
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-1">
              Explore
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-4 text-sm">
              {['Home', 'Blog', 'About', 'Contact'].map((label, index) => (
                <motion.a
                  key={label}
                  href="#"
                  className="relative inline-block py-1 group"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'tween', duration: 0.3 }}
                >
                  <span>{label}</span>
                  <div
                    className="absolute left-0 bottom-0 h-[2px] w-0 bg-[#9FC49F] group-hover:w-13 transition-all"
                    aria-hidden="true"
                  ></div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter + Social */}
          <motion.div
            id="intelhue-footer-newsletter"
            className="col-span-1 md:col-span-2 flex flex-col gap-4 md:ml-10"
            variants={fadeIn}
            custom={2}
          >
            <h4 className="text-sm font-semibold uppercase tracking-wider">
              Stay in the loop
            </h4>
            <p className="text-sm opacity-90">
              Subscribe for concise AI & tech intelligence—two insights monthly.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="email"
                placeholder="you@intelhue.ai"
                aria-label="email"
                className="flex-1 px-4 py-2 rounded-md bg-[#F3F5F1] text-[#1A3C34] placeholder:italic placeholder:opacity-60 border border-transparent focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#9FC49F]"
              />
              <motion.button
                type="submit"
                className="mt-1 sm:mt-0 px-6 py-2 rounded-md font-semibold tracking-wide flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg,#4C8F5B,#9FC49F)',
                  color: '#1A3C34',
                }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>

            {/* Social Icons */}
            <motion.div id="intelhue-footer-social" className="mt-4">
              <div className="flex flex-wrap gap-3 text-lg">
                {[
                  { icon: <FaFacebookF />, label: 'Facebook', href: '#' },
                  { icon: <FaDribbble />, label: 'Dribbble', href: '#' },
                  { icon: <FaTwitter />, label: 'Twitter', href: '#' },
                  { icon: <FaLinkedinIn />, label: 'LinkedIn', href: '#' },
                  { icon: <FaGithub />, label: 'GitHub', href: '#' },
                ].map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="p-2 rounded-full transition duration-200 flex items-center justify-center bg-[#4C8F5B] text-[#F3F5F1] min-w-[44px] min-h-[44px]"
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
              <div className="mt-2 text-xs opacity-80">
                Follow INTELHUE for quick updates and community signal.
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          id="intelhue-footer-bottom"
          className="mt-12 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 py-6 text-[12px]">
            <div className="text-center md:text-left text-sm">
              &copy; {new Date().getFullYear()} INTELHUE. All rights reserved. Designed
              for the future of AI & Technology.
            </div>
            <div className="flex flex-wrap gap-5 justify-center">
              {['Terms', 'Privacy', 'RSS', 'Sitemap'].map((t) => (
                <motion.a
                  key={t}
                  href="#"
                  className="hover:underline uppercase tracking-wide"
                  style={{ fontSize: '10px' }}
                  whileHover={{ scale: 1.05 }}
                >
                  {t}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
