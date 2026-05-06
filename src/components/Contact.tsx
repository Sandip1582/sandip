"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import { Mail, Phone, Send, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import SectionWrapper, { SectionHeader } from "./SectionWrapper";
import { personalInfo } from "@/lib/data";

// ====================================
// Contact Section - Form with glassmorphism design
// ====================================
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form validation
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate form submission
    setStatus("success");
    setTimeout(() => {
      setStatus("idle");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: `+91 ${personalInfo.phone}`,
      href: `tel:+91${personalInfo.phone}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Sandeep Narnaware",
      href: personalInfo.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Sandip1582",
      href: personalInfo.github,
    },
  ];

  return (
    <SectionWrapper id="contact" className="relative">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-accent)]/5 rounded-full blur-[150px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[var(--color-secondary)]/5 rounded-full blur-[150px]" />
      </div>

      <SectionHeader title="Contact" subtitle="Get in touch" />

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 relative z-10">
        {/* Contact Info - Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Let&apos;s work together
            </h3>
            <p className="text-[var(--color-muted)] leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 glass glass-hover rounded-xl group transition-all duration-300"
                whileHover={{ x: 5 }}
              >
                <div className="p-2.5 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/20 transition-colors">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[var(--color-foreground)] group-hover:text-white transition-colors">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 text-sm text-[var(--color-muted)]">
            <MapPin size={16} className="text-[var(--color-accent)]" />
            <span>{personalInfo.location}</span>
          </div>
        </motion.div>

        {/* Contact Form - Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 lg:p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--color-foreground)] mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white text-sm placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all ${
                    errors.name ? "border-red-500" : "border-[var(--color-border)]"
                  }`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--color-foreground)] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white text-sm placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all ${
                    errors.email ? "border-red-500" : "border-[var(--color-border)]"
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-[var(--color-foreground)] mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-white text-sm placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all"
                placeholder="What's this about?"
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[var(--color-foreground)] mb-2">
                Message *
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white text-sm placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 transition-all resize-none ${
                  errors.message ? "border-red-500" : "border-[var(--color-border)]"
                }`}
                placeholder="Tell me about your project..."
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white font-medium rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={16} />
              Send Message
            </motion.button>

            {/* Success Toast */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 px-4 py-3 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm"
              >
                <CheckCircle size={16} />
                Message sent successfully! I&apos;ll get back to you soon.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
