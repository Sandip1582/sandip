"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Award, Sparkles } from "lucide-react";
import SectionWrapper, { SectionHeader } from "./SectionWrapper";
import { aboutData } from "@/lib/data";

// ====================================
// About Section - Two-column layout with education card
// ====================================
export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <SectionWrapper id="about">
      <SectionHeader title={aboutData.title} subtitle={aboutData.subtitle} />

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left Column - About Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {aboutData.description.map((paragraph, index) => (
            <p
              key={index}
              className="text-[var(--color-muted)] leading-relaxed text-base lg:text-lg"
            >
              {paragraph}
            </p>
          ))}

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
            {aboutData.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center gap-3 p-3 glass rounded-xl"
              >
                <Sparkles size={16} className="text-[var(--color-accent)] shrink-0" />
                <span className="text-sm text-[var(--color-foreground)]">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Education Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Education Card */}
          <div className="glass glass-hover rounded-2xl p-6 lg:p-8 glow-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Education</h3>
                <p className="text-sm text-[var(--color-muted)]">Academic Background</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[var(--color-foreground)]">
                  {aboutData.education.degree}
                </h4>
                <div className="flex items-center gap-2 mt-2 text-sm text-[var(--color-muted)]">
                  <MapPin size={14} />
                  <span>{aboutData.education.institution}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-accent)]/10">
                  <Award size={14} className="text-[var(--color-accent)]" />
                  <span className="text-sm font-medium text-[var(--color-accent-light)]">
                    GPA: {aboutData.education.gpa}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-secondary)]/10">
                  <span className="text-sm text-[var(--color-secondary-light)]">
                    {aboutData.education.duration}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: "1+", label: "Years Exp." },
              { value: "10+", label: "Projects" },
              { value: "8.37", label: "GPA" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass glass-hover rounded-xl p-4 text-center"
              >
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-[var(--color-muted)] mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
