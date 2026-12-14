"use client";

import * as React from "react";
import {
  BookOpen,
  Briefcase,
  Compass,
  Droplets,
  PenTool,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewPlaceholderProps {
  project: ProjectItem;
}

const layoutMeta: Record<
  ProjectItem["previewLayout"],
  {
    icon: React.ComponentType<{ className?: string }>;
    route: string;
    blocks: string[];
    accentNote: string;
  }
> = {
  portal: {
    icon: Briefcase,
    route: "/jobs · role-based-auth",
    blocks: ["Job Feed", "Role Access", "Applicant Flow"],
    accentNote: "MERN Architecture",
  },
  canvas: {
    icon: PenTool,
    route: "/editor · react-konva",
    blocks: ["Toolbar", "2D Canvas", "Media Assets"],
    accentNote: "Canvas Workspace",
  },
  travel: {
    icon: Compass,
    route: "/destinations · responsive-ui",
    blocks: ["Hero View", "Destinations", "Packages"],
    accentNote: "Responsive Layout",
  },
  tracker: {
    icon: Droplets,
    route: "/dashboard · daily-intake",
    blocks: ["Hydration", "Nutrition Log", "Summary"],
    accentNote: "Team Project UI",
  },
  learning: {
    icon: BookOpen,
    route: "/courses · structured-modules",
    blocks: ["Curriculum", "Lesson View", "Resources"],
    accentNote: "Structured Content",
  },
};

export function ProjectPreviewPlaceholder({
  project,
}: ProjectPreviewPlaceholderProps) {
  const meta = layoutMeta[project.previewLayout];
  const Icon = meta.icon;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0a101e] p-3.5 sm:p-5">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50"
      />

      {/* Browser Wireframe Bar */}
      <div className="relative z-10 flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-[#111827]/95 px-2.5 py-2 sm:px-3">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-700" />
          <span className="h-2 w-2 rounded-full bg-slate-700" />
          <span className="h-2 w-2 rounded-full bg-blue-500/75" />
        </div>
        <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-slate-400 sm:text-[11px]">
          {meta.route}
        </span>
        <span className="shrink-0 rounded border border-slate-700/80 bg-slate-900/90 px-1.5 py-0.5 font-mono text-[9px] text-slate-400 sm:text-[10px]">
          Preview
        </span>
      </div>

      {/* Domain-tailored Wireframe Surface */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-3 text-center sm:py-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
        <p className="mt-2.5 font-[family-name:var(--font-display)] text-sm font-semibold text-slate-100 sm:text-base">
          {project.title}
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-400">
          {project.tagline}
        </p>

        {/* Minimal Wireframe Structural Skeleton */}
        <div className="mt-4 grid w-full max-w-sm grid-cols-3 gap-2">
          {meta.blocks.map((block, idx) => (
            <div
              key={block}
              className="rounded-lg border border-slate-800/90 bg-[#111827]/85 px-2 py-2 text-left"
            >
              <div
                className={
                  idx === 1
                    ? "mb-1.5 h-1 w-8 rounded-full bg-blue-500/60"
                    : "mb-1.5 h-1 w-6 rounded-full bg-slate-700"
                }
              />
              <span className="block truncate font-mono text-[10px] text-slate-300">
                {block}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Honest Footer Metadata */}
      <div className="relative z-10 flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-500">
        <span>{meta.accentNote}</span>
      </div>
    </div>
  );
}
