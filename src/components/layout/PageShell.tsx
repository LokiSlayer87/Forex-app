import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageShellProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Reading pages use a narrower column. */
  narrow?: boolean;
  children: ReactNode;
}

const PageShell = ({ title, description, actions, narrow, children }: PageShellProps) => (
  <main className="min-h-[calc(100dvh-4rem)] bg-gradient-to-br from-secondary via-background to-accent/30 pb-28 md:pb-16">
    <div className={cn("mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10 space-y-6", narrow ? "max-w-3xl" : "max-w-6xl 2xl:max-w-7xl")}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
        <div className="space-y-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{title}</h1>
          {description && <p className="text-sm md:text-base text-muted-foreground max-w-2xl">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
      </header>
      {children}
    </div>
  </main>
);

export default PageShell;
