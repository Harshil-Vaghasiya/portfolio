import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Code2, Gauge, Layers, Wallet } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Component-driven",
    description:
      "Scalable component architectures and design systems that stay maintainable as products grow.",
  },
  {
    icon: Gauge,
    title: "Performance-minded",
    description:
      "Core Web Vitals, bundle budgets, image and font strategy — performance is a feature, not an afterthought.",
  },
  {
    icon: Wallet,
    title: "Web3 fluent",
    description:
      "Wallet UX, Ethers.js integrations, transaction states and edge-cases handled with care.",
  },
  {
    icon: Layers,
    title: "API agnostic",
    description:
      "Comfortable with REST, GraphQL and real-time data. I build UIs that scale with the data behind them.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Frontend engineering that connects{" "}
          <span className="text-gradient">design, data and the chain.</span>
        </>
      }
      description="I partner with product teams, designers and smart-contract engineers to ship polished, production-ready interfaces. Over the last 4 years I've worked across institutional fintech, DeFi, legal services and early-stage startups."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-violet-400/30 hover:bg-white/[0.04]">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
              />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-violet-300">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {p.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
