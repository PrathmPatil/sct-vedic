import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  titleMr,
  description,
  center,
  dark,
}: {
  eyebrow?: string;
  title: string;
  titleMr?: string;
  description?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && (
        <span
          className={cn(
            "inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
            dark ? "bg-leaf-800 text-gold-300" : "bg-leaf-100 text-leaf-700"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-balance",
          dark ? "text-white" : "text-leaf-950"
        )}
      >
        {title}
      </h2>
      {titleMr && (
        <p
          className={cn(
            "font-deva mt-1 text-lg font-semibold",
            dark ? "text-gold-200" : "text-earth-700"
          )}
        >
          {titleMr}
        </p>
      )}
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            dark ? "text-leaf-100/80" : "text-leaf-900/70"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-xs font-semibold text-leaf-700",
        className
      )}
    >
      {children}
    </span>
  );
}
