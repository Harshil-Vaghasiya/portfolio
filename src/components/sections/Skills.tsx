import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Stack"
      title={
        <>
          Tools I reach for <span className="text-gradient">every day.</span>
        </>
      }
      description="The modern frontend stack I use to ship production-ready products — with special focus on React, Next.js and Web3 integrations."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.04}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-violet-400/30 hover:bg-white/[0.04]">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-accent/90">
                {group.group}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-foreground/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
