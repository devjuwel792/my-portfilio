"use client";

import { Button } from "@/app/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ProjectCard } from "@/components/ProjectCard";
import useMobileDetection from "@/hooks/use-mobile";
import { IProjectData, projectsData } from "@/lib/data";
import { Filter, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const isMobileScreen = useMobileDetection();

  const categories = useMemo(() => {
    const cats = [
      "All",
      ...Array.from(new Set(projectsData.map((p: IProjectData) => p.CATEGORY))),
    ];
    return cats;
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project: IProjectData) => {
      const matchesSearch =
        project.TITLE.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.DESCRIPTION.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || project.CATEGORY === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
  };

  return (
    <div className="">
      {!isMobileScreen && <ParticleBackground />}

      <main className="px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#e92063] via-pink-400 to-pink-300 bg-clip-text mb-4">
              Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse my portfolio with search and filters
            </p>
          </div>

          {/* Filters */}
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-xl border border-primary/20 bg-gradient-to-r from-muted/30 to-background/50 backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent transition-all duration-300 text-lg"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-primary/10 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="flex flex-col sm:flex-row gap-4 items-end justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>
                  {filteredProjects.length} of {projectsData.length} projects
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 rounded-xl border border-primary/20 bg-gradient-to-r from-muted/30 to-background/50 backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent w-full sm:w-64 text-base"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {(searchTerm || selectedCategory !== "All") && (
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="border-primary/30 hover:border-primary"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-8">
            {filteredProjects.length > 0 ? (
              <ul className="space-y-6">
                {filteredProjects.map((project: IProjectData) => (
                  <ProjectCard key={project.ID} project={project} />
                ))}
              </ul>
            ) : (
              <div className="text-center py-24 space-y-4">
                <div className="w-32 h-32 mx-auto bg-muted/50 rounded-2xl flex items-center justify-center mb-6">
                  <Search className="h-16 w-16 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">
                  No projects found
                </h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Try adjusting your search terms or filter settings
                </p>
                <Button
                  onClick={clearFilters}
                  size="lg"
                  className="bg-gradient-to-r from-primary/20 to-primary/30"
                >
                  Show All Projects
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
