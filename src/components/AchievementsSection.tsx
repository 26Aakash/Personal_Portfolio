"use client";

import * as React from "react";
import { Award, BadgeCheck, Trophy, Users } from "lucide-react";
import {
  achievementsData,
  certificationsAndLeadership,
} from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Recognition"
          title="Achievements & Certifications"
          description="Hackathon recognition, academic scholarships, cloud certification, and student leadership."
        />

        {/* Awards & Scholarships Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {achievementsData.map((item, index) => {
            const Icon = item.category === "Hackathon" ? Trophy : Award;
            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#111827]/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-[#141d31]">
                  <div className="min-w-0">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="accent">{item.period}</Badge>
                    </div>

                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Verified Certification & Leadership */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificationsAndLeadership.map((item, index) => {
            const Icon = item.kind === "Certification" ? BadgeCheck : Users;
            return (
              <Reveal key={item.id} delay={0.12 + index * 0.08}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-800/80 bg-[#0d1424] p-6 transition-colors hover:border-blue-500/35">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                      {item.kind}
                    </p>
                    <h4 className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      {item.meta}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
