"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Download,
  Mail,
  MapPin,
  User,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.48,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden border-b border-slate-800/70 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:min-h-[calc(100vh-4rem)] lg:py-24"
    >
      {/* Subtle architectural background grid & restrained electric-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ambient-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_38%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[8%] h-[480px] w-[480px] rounded-full bg-blue-500/[0.12] blur-[130px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              {siteConfig.availableForOpportunities && (
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
                  <span className="relative flex h-2 w-2">
                    {!shouldReduceMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
                  </span>
                  Available for opportunities
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                {siteConfig.location}
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.08)}>
              <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.22em] text-blue-400">
                {"// Portfolio"}
              </p>
              <h1 className="text-balance font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                {siteConfig.name}
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-blue-500/80" />
                <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-blue-400 sm:text-2xl">
                  {siteConfig.title}
                </p>
              </div>
            </motion.div>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-6 max-w-xl text-base leading-[1.75] text-slate-300 sm:text-lg"
            >
              {siteConfig.tagline}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "shadow-lg shadow-blue-950/50"
                )}
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.resumePdfPath}
                download={siteConfig.resumeFileName}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" })
                )}
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Direct Links */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6"
            >
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-blue-400" />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 break-all text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{siteConfig.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Prominent Profile Photograph */}
          <motion.div
            {...fadeUp(0.18)}
            className="float-soft mx-auto w-full min-w-0 max-w-[350px] sm:max-w-[380px] lg:col-span-5 lg:ml-auto lg:max-w-[400px]"
          >
            <div className="relative rounded-2xl border border-slate-700/80 bg-[#111827]/95 p-3 shadow-2xl shadow-black/60 ring-1 ring-blue-500/15 transition-colors duration-300 hover:border-blue-500/40">
              {/* IDE-style top frame bar */}
              <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 px-1 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500/85" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  aakash-joshi.tsx
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#0c1324]">
                {siteConfig.profileImage ? (
                  <>
                    <Image
                      src={siteConfig.profileImage}
                      alt={`${siteConfig.name} — ${siteConfig.title}`}
                      fill
                      priority
                      quality={75}
                      sizes="(max-width: 640px) 350px, (max-width: 1024px) 380px, 400px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0f1c]/90 via-[#0a0f1c]/40 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-slate-700/60 bg-[#0a0f1c]/80 px-3 py-2 backdrop-blur-md">
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-xs font-semibold text-white">
                          {siteConfig.name}
                        </p>
                        <p className="font-mono text-[10px] text-blue-300">
                          {siteConfig.title}
                        </p>
                      </div>
                      <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                        {siteConfig.location}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
                    <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Code2 className="h-3.5 w-3.5 text-blue-400" />
                        <span>PROFILE</span>
                      </span>
                      <span>INDIA</span>
                    </div>
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-500/35 bg-blue-500/10 text-blue-400">
                        <User className="h-12 w-12 stroke-[1.5]" />
                      </div>
                      <p className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                        {siteConfig.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-blue-400">
                        {siteConfig.title}
                      </p>
                    </div>
                    <div className="relative z-10 rounded-xl border border-slate-800/90 bg-[#0a0f1c]/85 p-3 font-mono text-[11px] text-slate-400">
                      Full Stack Web Development
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
