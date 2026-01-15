"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/profile";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  featured?: boolean;
}

export function ProjectCard({ project, index = 0, featured = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={cn(
        "bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-all",
        featured && "md:col-span-2"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
            {project.company && (
              <span className="text-sm text-muted-foreground">@ {project.company}</span>
            )}
          </div>
          {project.disclaimer && (
            <p className="text-xs text-muted-foreground italic mb-2">{project.disclaimer}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{project.period}</span>
            <span className="px-2 py-1 rounded-full bg-muted text-xs">{project.type}</span>
          </div>
        </div>
      </div>

      <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>

      {project.impactCallouts?.[0] && (
        <div className="mb-4 flex items-start gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 text-primary mt-0.5" />
          <span>{project.impactCallouts[0]}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground">
            +{project.technologies.length - 5}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.skillsDemonstrated.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 text-xs rounded-md border border-border text-muted-foreground"
          >
            {skill}
          </span>
        ))}
      </div>

      <Link
        href={`/projects/${project.id}`}
        className="inline-flex items-center text-sm font-medium text-primary hover:underline group"
      >
        View Details
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}