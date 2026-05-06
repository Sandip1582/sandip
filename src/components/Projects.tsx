"use client";

import { motion } from "framer-motion";
import { ExternalLink, Globe } from "lucide-react";
import Image from "next/image";
import SectionWrapper, { SectionHeader } from "./SectionWrapper";
import { projectsData } from "@/lib/data";

// ====================================
// Projects Section - Modern animated project cards
// ====================================
export default function Projects() {
  return (
    <SectionWrapper id="projects" className="relative">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--color-secondary)]/5 rounded-full blur-[150px]" />
      </div>

      <SectionHeader title={projectsData.title} subtitle={projectsData.subtitle} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {projectsData.projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}

// ====================================
// Individual Project Card
// ====================================
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projectsData.projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -5 }}
      className="group glass glass-hover rounded-2xl overflow-hidden glow-border"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[var(--color-accent)]/20 to-[var(--color-secondary)]/20">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-[var(--color-accent)]/0 group-hover:bg-[var(--color-accent)]/10 transition-colors duration-500" />

        {/* Live Demo Button - appears on hover */}
        <motion.a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 p-2.5 glass rounded-xl text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[var(--color-accent)]/30"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Visit ${project.title}`}
        >
          <ExternalLink size={16} />
        </motion.a>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-white group-hover:text-[var(--color-accent-light)] transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-[var(--color-accent)]/10 text-[var(--color-accent-light)] border border-[var(--color-accent)]/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Live Demo Link */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-light)] transition-colors group/link"
        >
          <Globe size={14} />
          <span>Live Demo</span>
          <ExternalLink
            size={12}
            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>
    </motion.div>
  );
}
