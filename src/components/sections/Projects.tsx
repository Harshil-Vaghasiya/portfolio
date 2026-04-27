import clsx from "clsx";
import { ArrowUpRight, Lock } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/lib/data";

const accentMap: Record<Project["accent"], string> = {
  violet: "from-violet-500/30 via-fuchsia-500/10 to-transparent",
  cyan: "from-cyan-500/30 via-sky-500/10 to-transparent",
  amber: "from-amber-400/30 via-orange-500/10 to-transparent",
  rose: "from-rose-500/30 via-pink-500/10 to-transparent",
  emerald: "from-emerald-500/30 via-teal-500/10 to-transparent",
};

const accentTextMap: Record<Project["accent"], string> = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  amber: "text-amber-300",
  rose: "text-rose-300",
  emerald: "text-emerald-300",
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title={
        <>
          Projects I&apos;ve shipped{" "}
          <span className="text-gradient">to production.</span>
        </>
      }
      description="A mix of institutional, commercial and Web3 products built with Next.js and modern tooling. More work available on request."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isLive = project.status === "live";
  const Tag = isLive ? "a" : "div";
  const tagProps = isLive
    ? {
        href: project.href,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Tag
      {...(tagProps as Record<string, string>)}
      className={clsx(
        "group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition",
        isLive
          ? "hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.04]"
          : "cursor-default"
      )}
    >
      <div
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-x-0 -top-24 h-48 bg-gradient-to-b opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90",
          accentMap[project.accent]
        )}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className={clsx(
                "font-mono text-[11px] uppercase tracking-[0.2em]",
                accentTextMap[project.accent]
              )}
            >
              {project.tagline}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <div className="flex-none">
            {isLive ? (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground transition group-hover:-rotate-12 group-hover:border-violet-400/50 group-hover:bg-violet-500/15">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            ) : (
              <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-[11px] font-medium uppercase tracking-wider text-muted">
                <Lock className="h-3 w-3" /> Private
              </span>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-foreground/80"
            >
              {tag}
            </li>
          ))}
        </ul>

        {isLive && project.href && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {new URL(project.href).hostname.replace(/^www\./, "")}
          </p>
        )}
      </div>
    </Tag>
  );
}
