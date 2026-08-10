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
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(47,111,108,0.1),transparent_40%,rgba(154,122,61,0.09))]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-teal-mist"
        >
          {heroContent.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="max-w-4xl font-display text-4xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl lg:text-[4.25rem]"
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
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Button href={heroContent.primaryCta.href}>
            {heroContent.primaryCta.label}
          </Button>
          <Button href={heroContent.secondaryCta.href} variant="secondary">
            {heroContent.secondaryCta.label}
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3"
        >
          {heroContent.highlights.map((item, i) => {
            const tones = [
              "border-cpm/25 bg-cpm/10 text-cpm-deep",
              "border-caipm/25 bg-caipm/10 text-caipm-deep",
              "border-overlap/30 bg-overlap/10 text-overlap-deep",
            ];
            return (
            <li
              key={item}
              className={`rounded-xl border px-4 py-3 text-sm font-medium shadow-sm ${tones[i % tones.length]}`}
            >
              {item}
            </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
