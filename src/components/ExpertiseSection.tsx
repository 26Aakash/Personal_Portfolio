"use client";

import * as React from "react";
import { Database, Layout, Server, ShieldCheck } from "lucide-react";
import { expertiseCategories, type ExpertiseCategory } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

const iconMap: Record<
  ExpertiseCategory["icon"],
  React.ComponentType<{ className?: string }>
> = {
  layout: Layout,
  server: Server,
  database: Database,
  shieldCheck: ShieldCheck,
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden scroll-mt-20 border-b border-slate-800/70 bg-[#0c1220] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 w-[92%] -translate-x-1/2 opacity-[0.085] sm:w-[82%] lg:w-[70%]"
      >
        <div className="rounded-xl border border-slate-500/40 bg-[#101827]/70 p-5 font-mono text-[11px] leading-6 text-slate-300 shadow-2xl sm:text-xs">
          <div className="mb-3 flex items-center gap-1.5 border-b border-slate-700/50 pb-3">
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
            <span className="ml-2 text-slate-500">portfolio/expertise.tsx</span>
          </div>
          <p>
            <span className="text-cyan-300/80">const</span> developer ={" "}
            <span className="text-blue-300/80">&quot;Aakash Joshi&quot;</span>;
          </p>
          <p>
            <span className="text-cyan-300/80">const</span> stack = [
            <span className="text-blue-300/80">
              &quot;React&quot;, &quot;Next.js&quot;, &quot;Node.js&quot;
            </span>
            ];
          </p>
          <p>
            <span className="text-cyan-300/80">export default</span> developer;
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="My Expertise"
          description="Technologies, frameworks, and engineering practices I work with across frontend interfaces, backend services, databases, and software testing."
        />

        {/* Architectural Bordered Matrix inspired by clean developer workspaces */}
        <div className="grid overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827]/75 md:grid-cols-2">
          {expertiseCategories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal
                key={category.id}
                delay={index * 0.06}
                className="min-w-0 border-b border-slate-800/80 last:border-b-0 md:[&:nth-child(odd)]:border-r md:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <article className="group relative flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#141d31]/90 sm:p-8">
                  {/* Subtle top accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-blue-500/80 transition-transform duration-300 origin-left group-hover:scale-x-100"
                  />

                  <div>
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-blue-400/50 group-hover:bg-blue-500/15">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white sm:text-xl">
                          {category.title}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-slate-500">
                        {category.index}
                      </span>
                    </div>

                    <p className="mb-6 text-sm leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700/70 bg-[#0b1120] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-blue-500/50 hover:text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
