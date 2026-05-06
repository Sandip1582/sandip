"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Wrench, Brain } from "lucide-react";
import SectionWrapper, { SectionHeader } from "./SectionWrapper";
import { skillsData } from "@/lib/data";

// ====================================
// Skills Section - Animated skill cards with progress bars
// ====================================

const categoryIcons: Record<string, React.ReactNode> = {
  Languages: <Code size={20} />,
  "Tools & Frameworks": <Wrench size={20} />,
  "Soft Skills": <Brain size={20} />,
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)]/5 rounded-full blur-[150px]" />
      </div>

      <SectionHeader title={skillsData.title} subtitle={skillsData.subtitle} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {skillsData.categories.map((category, catIndex) => (
          <SkillCategory
            key={category.name}
            name={category.name}
            skills={category.skills}
            icon={categoryIcons[category.name]}
            index={catIndex}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

// ====================================
// Skill Category Card
// ====================================
function SkillCategory({
  name,
  skills,
  icon,
  index,
}: {
  name: string;
  skills: { name: string; level: number }[];
  icon: React.ReactNode;
  index: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="glass glass-hover rounded-2xl p-6 group"
    >
      {/* Category Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/20 transition-colors">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-white">{name}</h3>
      </div>

      {/* Skills List */}
      <div className="space-y-4">
        {skills.map((skill, skillIndex) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            inView={inView}
            delay={skillIndex * 0.1 + index * 0.15}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ====================================
// Individual Skill Bar
// ====================================
function SkillBar({
  name,
  level,
  inView,
  delay,
}: {
  name: string;
  level: number;
  inView: boolean;
  delay: number;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-[var(--color-foreground)]">{name}</span>
        <span className="text-xs text-[var(--color-muted)]">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-secondary)]"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
