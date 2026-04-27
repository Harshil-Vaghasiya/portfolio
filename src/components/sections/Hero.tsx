"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, black 40%, transparent 80%)",
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for freelance & full-time roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[64px]"
            >
              Building fast,{" "}
              <span className="text-gradient">delightful interfaces</span>
              <br className="hidden sm:block" /> for the web & Web3.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg"
            >
              I&apos;m {siteConfig.name.split(" ")[0]}, a Frontend Developer with
              4+ years of experience shipping scalable React and Next.js
              applications — from institutional fintech to cross-chain DeFi
              protocols.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] transition hover:shadow-[0_10px_50px_-8px_rgba(139,92,246,0.95)]"
              >
                View my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 text-sm font-medium text-foreground transition hover:border-violet-400/40 hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Download resume
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-br from-violet-500/35 via-fuchsia-500/15 to-cyan-500/25 blur-3xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] p-2 backdrop-blur">
              <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                <Image
                  src="/avatar.png"
                  alt={`${siteConfig.name} — portrait`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 80vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent"
                />
              </div>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-background/70 px-3 py-2 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                    {siteConfig.location.split(",")[0]}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {siteConfig.name}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open
                </span>
              </div>
            </div>

            <div
              aria-hidden
              className="absolute -right-3 -top-3 hidden h-20 w-20 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/60 to-fuchsia-500/40 shadow-[0_0_40px_-10px_rgba(139,92,246,0.8)] lg:block"
            />
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 hidden h-16 w-16 rounded-full border border-white/10 bg-gradient-to-br from-cyan-500/50 to-sky-500/30 shadow-[0_0_40px_-10px_rgba(34,211,238,0.8)] lg:block"
            />
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/5 pt-10 sm:grid-cols-4"
        >
          <Stat value="4+" label="Years of experience" icon={<Sparkles className="h-4 w-4" />} />
          <Stat value="20+" label="Production projects" />
          <Stat value="10+" label="Web3 projects" />
          <Stat value={siteConfig.location} label="Based in" icon={<MapPin className="h-4 w-4" />} />
        </motion.dl>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
        {icon}
        {label}
      </dt>
      <dd className="mt-2 text-lg font-semibold text-foreground sm:text-xl">
        {value}
      </dd>
    </div>
  );
}
