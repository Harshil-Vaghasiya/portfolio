import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  containerClassName,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative scroll-mt-20 py-16 sm:py-20",
        className
      )}
      {...rest}
    >
      <div
        className={clsx(
          "mx-auto w-full max-w-6xl px-6 sm:px-8",
          containerClassName
        )}
      >
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-accent/90">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
