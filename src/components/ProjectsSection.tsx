"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import {
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";
import { ProjectPreviewPlaceholder } from "@/components/ProjectPreviewPlaceholder";

const categories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Frontend",
  "Team Project",
];

function ProjectMedia({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  if (project.showPreview === false) return null;

  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120]",
        className
      )}
    >
      {project.screenshot ? (
        <>
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-800/90 bg-[#111827] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-slate-400 sm:text-[11px]">
              {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
            <span className="shrink-0 rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300 sm:text-[10px]">
              Live Screenshot
            </span>
          </div>
          <div className="relative flex-1 overflow-hidden bg-white">
            <Image
              src={project.screenshot}
              alt={`${project.title} live application screenshot`}
              fill
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </>
      ) : (
        <ProjectPreviewPlaceholder project={project} />
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = React.useState<ProjectItem | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  const categoryCounts = React.useMemo(() => {
    return categories.reduce<Record<ProjectCategory, number>>(
      (acc, cat) => {
        acc[cat] =
          cat === "All"
            ? projectsData.length
            : projectsData.filter((p) => p.category === cat).length;
        return acc;
      },
      { All: 0, "Full Stack": 0, Frontend: 0, "Team Project": 0 }
    );
  }, []);

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const spotlightProject =
    selectedCategory === "All" ? filteredProjects[0] : null;
  const gridProjects = spotlightProject
    ? filteredProjects.slice(1)
    : filteredProjects;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Applications built across full-stack web architecture, interactive canvas editing, responsive frontend design, and collaborative team development."
            className="mb-0 lg:max-w-xl"
          />

          {/* Category Filter */}
          <Reveal className="shrink-0">
            <div
              role="group"
              aria-label="Filter projects"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70",
                      active
                        ? "border-blue-500/50 bg-blue-500/15 text-blue-300 shadow-sm shadow-blue-950/40"
                        : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        "rounded px-1 text-[10px]",
                        active
                          ? "bg-blue-500/20 text-blue-200"
                          : "text-slate-500"
                      )}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Spotlight Project (Featured #1 when viewing All) */}
        <AnimatePresence mode="wait">
          {spotlightProject && (
            <motion.div
              key={`spotlight-${spotlightProject.id}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-12"
            >
              <article className="group grid overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827]/85 p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#141d31] sm:p-7 lg:grid-cols-12 lg:gap-8">
                {spotlightProject.showPreview !== false && (
                  <div className="min-w-0 lg:col-span-7">
                    <ProjectMedia
                      project={spotlightProject}
                      className="min-h-[250px] w-full sm:min-h-0 sm:aspect-[16/10]"
                    />
                  </div>
                )}

                <div
                  className={cn(
                    "mt-6 flex min-w-0 flex-col justify-between lg:mt-0",
                    spotlightProject.showPreview === false
                      ? "lg:col-span-12"
                      : "lg:col-span-5"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="accent">Featured Project</Badge>
                      <span className="font-mono text-xs text-slate-500">
                        01
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white transition-colors group-hover:text-blue-300 sm:text-3xl">
                      {spotlightProject.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {spotlightProject.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {spotlightProject.technologies.map((tech) => (
                        <Badge key={tech} variant="default">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveProject(spotlightProject)}
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Project</span>
                    </Button>

                    {spotlightProject.liveUrl && (
                      <a
                        href={spotlightProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" })
                        )}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    {spotlightProject.githubUrl && (
                      <a
                        href={spotlightProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "secondary", size: "sm" })
                        )}
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid */}
        <motion.div
          key={`grid-${selectedCategory}`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className={cn(
            "grid items-stretch gap-6 md:grid-cols-2",
            spotlightProject ? "mt-8" : "mt-12"
          )}
        >
          {gridProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#141d31] sm:p-6"
            >
              <div className="flex min-w-0 flex-1 flex-col">
                {/* Hide preview media for projects with showPreview set to false */}
                {project.showPreview !== false && (
                  <ProjectMedia
                    project={project}
                    className="min-h-[250px] w-full sm:min-h-0 sm:aspect-[16/10]"
                  />
                )}

                <div className="mt-5 flex items-center justify-between gap-2">
                  <Badge variant="muted">{project.category}</Badge>
                  <span className="font-mono text-xs text-slate-500">
                    {String(
                      spotlightProject ? index + 2 : index + 1
                    ).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white transition-colors group-hover:text-blue-300">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="default" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setActiveProject(project)}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Project</span>
                </Button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" })
                    )}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "sm" })
                    )}
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      >
        <DialogContent>
          {activeProject && (
            <div>
              <DialogHeader>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{activeProject.category}</Badge>
                  <Badge variant="muted">
                    <Layers className="h-3 w-3" />
                    <span>
                      {activeProject.liveUrl
                        ? "Live Deployment Available"
                        : activeProject.githubUrl
                        ? "Source Repository Available"
                        : "Project Case Overview"}
                    </span>
                  </Badge>
                </div>
                <DialogTitle>{activeProject.title}</DialogTitle>
                <DialogDescription>{activeProject.tagline}</DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Implementation Focus
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {activeProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {(activeProject.liveUrl || activeProject.githubUrl) && (
                  <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "primary", size: "md" })
                        )}
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "secondary", size: "md" })
                        )}
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Source on GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {activeProject.showPreview !== false && (
                <div className="mt-5">
                  <ProjectMedia
                    project={activeProject}
                    className="min-h-[240px] w-full sm:min-h-0 sm:aspect-[16/9]"
                  />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
