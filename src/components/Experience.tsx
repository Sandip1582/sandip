"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import SectionWrapper, { SectionHeader } from "./SectionWrapper";
import { experienceData } from "@/lib/data";

// ====================================
// Experience Section - Vertical animated timeline
// ====================================
export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader title={experienceData.title} subtitle={experienceData.subtitle} />

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 timeline-line" />

        {/* Experience Items */}
        {experienceData.experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`relative flex flex-col md:flex-row gap-6 md:gap-12 mb-12 last:mb-0 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--color-accent)] border-4 border-[var(--color-background)] z-10 mt-8">
              {exp.isCurrent && (
                <div className="absolute inset-0 rounded-full bg-[var(--color-accent)] animate-ping opacity-50" />
              )}
            </div>

            {/* Spacer for layout */}
            <div className="hidden md:block md:w-1/2" />

            {/* Card */}
            <div className="ml-12 md:ml-0 md:w-1/2">
              <div className="glass glass-hover rounded-2xl p-6 glow-border group">
                {/* Badge */}
                {exp.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Current Role
                  </span>
                )}

                {/* Company & Role */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[var(--color-accent-light)] transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-[var(--color-accent)]">
                    <Briefcase size={14} />
                    <span className="text-sm font-medium">{exp.company}</span>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-3 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                    <MapPin size={12} />
                    <span>{exp.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
                    <Calendar size={12} />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, rIndex) => (
                    <motion.li
                      key={rIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: rIndex * 0.05 + 0.3 }}
                      className="flex items-start gap-2 text-sm text-[var(--color-muted)]"
                    >
                      <ChevronRight
                        size={14}
                        className="text-[var(--color-accent)] shrink-0 mt-0.5"
                      />
                      <span>{resp}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
