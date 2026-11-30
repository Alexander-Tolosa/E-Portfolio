"use client";

import React from "react";
import { content } from "@/data/content";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ViewAll } from "@/components/ui/ViewAll";

// The home page shows the first four in content.projects; /projects lists them all.
const FEATURED_COUNT = 4;

export function Projects() {
  const projects = content.projects.slice(0, FEATURED_COUNT);

  return (
    <section id="projects" className="pt-12 scroll-mt-12 select-text">
      {/* Section Header */}
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-[14px] font-medium text-brand-text-muted">Projects</h2>
      </div>

      {/* macOS Browser Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>

      {/* View all button below */}
      <div className="mt-6">
        <ViewAll href="/projects">View all projects ({content.projects.length})</ViewAll>
      </div>
    </section>
  );
}
