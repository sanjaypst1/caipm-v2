"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { heroContent } from "@/content/site";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <HeroScene />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(45,212,191,0.08),transparent_42%,rgba(91,143,212,0.1))]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-caipm"
        >
          {heroContent.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="max-w-4xl font-display text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl lg:text-[4.4rem]"
        >
          {heroContent.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg"
        >
          {heroContent.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-7 flex flex-wrap gap-2"
        >
          {heroContent.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-xs font-medium text-champagne-soft"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Button href={heroContent.primaryCta.href}>
            {heroContent.primaryCta.label}
          </Button>
          <Button href={heroContent.secondaryCta.href} variant="secondary">
            {heroContent.secondaryCta.label}
          </Button>
          <Button href={heroContent.tertiaryCta.href} variant="ghost">
            {heroContent.tertiaryCta.label}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
