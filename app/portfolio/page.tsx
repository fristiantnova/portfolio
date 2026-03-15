"use client";

import { useState } from "react";
import { H1, H2, H3, P } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Filter } from "lucide-react";
import { projectsData, categoriesData } from "@/data/projects";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredProjects = activeCategory === "Semua" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-16">
        <H1 className="mb-4">Karya & Portfolio</H1>
        <P className="text-lg">
          Kumpulan proyek yang pernah saya kerjakan. Mulai dari aplikasi web berskala enterprise, 
          aplikasi mobile cross-platform, hingga eksplorasi desain UI/UX.
        </P>
      </div>

      {/* Filter Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full no-scrollbar">
          <Filter className="h-4 w-4 text-neutral-500 mr-2 flex-shrink-0" />
          {categoriesData.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "primary" : "outline"}
              size="sm"
              className="rounded-full flex-shrink-0"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <Card key={idx} className="flex flex-col h-full p-0 overflow-hidden group">
            <div className="h-48 bg-neutral-200 dark:bg-neutral-800 w-full relative overflow-hidden">
               {/* Placeholder */}
               <div className="absolute inset-0 flex items-center justify-center text-neutral-400 group-hover:scale-105 transition-transform duration-500">
                  <span className="font-mono text-sm">[Preview: {project.title}]</span>
               </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-3">
                <H3 className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </H3>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded text-xs font-medium bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                    {tag}
                  </span>
                ))}
              </div>
              <P className="mt-0 text-sm flex-grow mb-6 leading-relaxed">
                {project.description}
              </P>
              <div className="flex items-center gap-3 mt-auto">
                <Button variant="outline" size="sm" className="rounded w-full" asChild>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Code
                  </a>
                </Button>
                <Button size="sm" className="rounded w-full" asChild>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="py-20 text-center text-neutral-500">
          Belum ada proyek untuk kategori ini.
        </div>
      )}
    </div>
  );
}
