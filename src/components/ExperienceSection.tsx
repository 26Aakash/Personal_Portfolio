"use client";

import * as React from "react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { experiencesData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-slate-800/70 bg-[#0c1220] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Career Path"
          title="Professional Experience"
          description="Practical software engineering internships building web and cross-platform applications, integrating APIs, and debugging production features."
        />

        <div className="relative space-y-8 pl-6 sm:pl-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800 sm:before:left-[11px]">
          {experiencesData.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.1}>
              <article className="group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#111827]/85 p-6 transition-all duration-200 hover:border-blue-500/40 hover:bg-[#141d31] sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 origin-bottom scale-y-50 bg-blue-500/80 transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-500 bg-[#0a0f1c] transition-transform duration-200 group-hover:scale-110 sm:-left-[29px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Left Metadata & Grouped Technologies Column */}
                  <div className="min-w-0 border-b border-slate-800/80 pb-5 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="accent">{exp.type}</Badge>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Calendar className="h-3.5 w-3.5 text-blue-400" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-2 inline-flex items-start gap-2 text-sm font-medium text-blue-300 sm:text-base">
                      <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{exp.company}</span>
                    </p>

                    <div className="mt-6 space-y-3 border-t border-slate-800/70 pt-4">
                      {exp.techGroups.map((group) => (
                        <div key={group.label}>
                          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {group.label}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((tech) => (
                              <Badge
                                key={tech}
                                variant="default"
                                className="text-[11px]"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Responsibilities Column */}
                  <div className="min-w-0 lg:col-span-7">
                    <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                      Key Contributions
                    </p>
                    <ul className="space-y-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
