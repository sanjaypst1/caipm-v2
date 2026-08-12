"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { shellHero } from "@/content/site";
import { useCourse } from "@/context/CourseProvider";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

export function Hero() {
  const { course } = useCourse();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <HeroScene />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(15,143,132,0.08),transparent_42%,rgba(47,111,181,0.1))]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-caipm"
        >
          {shellHero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="max-w-4xl font-display text-4xl leading-[1.05] text-ivory sm:text-5xl md:text-6xl lg:text-[4.2rem]"
        >
          {shellHero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg"
        >
          {shellHero.positioning}
        </motion.p>

        <motion.p
          key={course.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-cpm-deep"
        >
          Currently viewing <strong>{course.code}</strong>: {course.hero.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-7 flex flex-wrap gap-2"
        >
          {shellHero.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-medium text-champagne"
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
          <Button href="#selector">Select CPM or CAIPM</Button>
          <Button href="#agenda" variant="secondary">
            View 2-day agenda
          </Button>
          <Button href="#overview" variant="ghost">
            Explore overview
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
