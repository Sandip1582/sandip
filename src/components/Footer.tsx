"use client";

import { motion } from "framer-motion";
import { Heart, Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { personalInfo } from "@/lib/data";

// ====================================
// Footer Component
// ====================================
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-[var(--color-muted)] flex items-center gap-1"
          >
            <span>© 2025 Sandeep Narnaware. All rights reserved.</span>
          </motion.div>

          {/* Built with love */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm text-[var(--color-muted)] flex items-center gap-1.5"
          >
            <span>Built with</span>
            <Heart size={14} className="text-red-400 fill-red-400" />
            <span>using Next.js & Tailwind</span>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
              { icon: Github, href: personalInfo.github, label: "GitHub" },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 p-3 glass glass-hover rounded-xl text-[var(--color-muted)] hover:text-white z-40 transition-all duration-300"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
