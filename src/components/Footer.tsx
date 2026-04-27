import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-white/5 bg-background-soft/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-center">
        <div>
          <Link
            href="#top"
            className="flex items-center gap-2 font-mono text-sm"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-violet-500/80 via-fuchsia-500/40 to-cyan-500/60 text-[13px] font-semibold text-white">
              HV
            </span>
            <span className="text-foreground/90">{siteConfig.name}</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Frontend Developer crafting performant React, Next.js and Web3
            experiences. Based in {siteConfig.location}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-foreground"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-foreground"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.email}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
