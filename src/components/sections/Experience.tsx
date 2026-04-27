import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          A timeline of <span className="text-gradient">building in the open.</span>
        </>
      }
      description="Roles and responsibilities that shaped how I ship — from REST APIs to Web3 product suites."
    >
      <ol className="relative ml-2 border-l border-white/10 pl-8 sm:ml-4">
        {experiences.map((exp, i) => (
          <li key={`${exp.role}-${exp.period}`} className="group relative pb-12 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[37px] top-1 flex h-4 w-4 items-center justify-center sm:-left-[41px]"
            >
              <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_0_4px_rgba(139,92,246,0.15)]" />
            </span>
            <Reveal delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-violet-400/30 hover:bg-white/[0.04]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.role}
                    {exp.company && (
                      <span className="font-normal text-muted"> · {exp.company}</span>
                    )}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                    {exp.period}
                  </p>
                </div>
                {exp.location && (
                  <p className="mt-1 text-xs text-muted/80">{exp.location}</p>
                )}
                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-violet-400/70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
