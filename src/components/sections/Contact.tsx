import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something{" "}
          <span className="text-gradient">worth shipping.</span>
        </>
      }
      description="Have a product, idea or role in mind? I'd love to hear about it. The fastest way to reach me is email — I usually reply within a day."
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] via-violet-500/[0.04] to-cyan-500/[0.04] p-6 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
          />

          <div className="relative grid gap-10 md:grid-cols-5">
            <div className="md:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-accent/90">
                Get in touch
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
                Open to freelance, contract and full-time roles.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-6 text-muted">
                I&apos;m currently exploring opportunities with teams building
                thoughtful products in fintech, Web3 and developer tools. If
                that&apos;s you, drop me a line.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}?subject=Hello%20Harshil`}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] transition hover:shadow-[0_10px_50px_-8px_rgba(139,92,246,0.95)]"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 text-sm font-medium text-foreground transition hover:border-violet-400/40 hover:bg-white/10"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <ul className="md:col-span-2 md:border-l md:border-white/10 md:pl-10">
              <ContactRow icon={<Mail className="h-4 w-4" />} label="Email">
                <a
                  href={siteConfig.socials.email}
                  className="hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </ContactRow>
              <ContactRow icon={<Phone className="h-4 w-4" />} label="Phone">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </ContactRow>
              <ContactRow icon={<MapPin className="h-4 w-4" />} label="Location">
                {siteConfig.location}
              </ContactRow>
              <ContactRow
                icon={<LinkedInIcon className="h-4 w-4" />}
                label="LinkedIn"
              >
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  harshil-vaghasiya
                </a>
              </ContactRow>
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3 border-b border-white/5 py-4 last:border-b-0">
      <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-violet-300">
        {icon}
      </span>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          {label}
        </p>
        <p className="mt-0.5 text-sm text-muted">{children}</p>
      </div>
    </li>
  );
}
