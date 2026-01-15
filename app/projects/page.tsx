"use client";

import { useMemo, useState } from "react";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return profile.projects.filter((project) => {
      if (featuredOnly && !project.featured) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        project.title,
        project.description,
        project.company,
        project.technologies.join(" "),
        project.skillsDemonstrated.join(" "),
        (project.tags ?? []).join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [query, featuredOnly]);

  return (
    <div className="min-h-screen pt-16">
      <Section title="Projects" subtitle="Technical solutions and implementations across enterprise networking, security, and cloud infrastructure">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, or tech..."
            aria-label="Search projects"
            className="w-full md:max-w-md px-4 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            variant={featuredOnly ? "default" : "outline"}
            onClick={() => setFeaturedOnly((prev) => !prev)}
            aria-pressed={featuredOnly}
          >
            Featured Projects
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 text-center text-muted-foreground">
            No projects found. Try a different search term.
          </div>
        )}
      </Section>
    </div>
  );
}