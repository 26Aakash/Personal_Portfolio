"use client";

import * as React from "react";
import { GraduationCap, Layers, Terminal } from "lucide-react";
import { aboutData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

const highlightIcons = [GraduationCap, Layers, Terminal];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Introduction"
          title={aboutData.heading}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <Reveal className="min-w-0 space-y-5 lg:col-span-7">
            {aboutData.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.75] text-slate-300 sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Structured Highlights */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {aboutData.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx] ?? Terminal;
              return (
                <Reveal key={item.label} delay={idx * 0.08}>
                  <div className="group rounded-xl border border-slate-800 bg-[#111827]/75 p-5 transition-all duration-200 hover:border-blue-500/40 hover:bg-[#151e32]">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-blue-400/50">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                          {item.label}
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                          {item.value}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
