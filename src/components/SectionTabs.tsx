import { NavLink } from "@/components/NavLink";

export interface SectionTab {
  label: string;
  to: string;
  end?: boolean;
}

// Tab bar for a top-level section. Each tab is a real nested route, so every
// tab URL deep-links and survives reload.
export function SectionTabs({ tabs }: { tabs: SectionTab[] }) {
  return (
    <nav className="flex flex-wrap gap-1 border-b border-border pb-2 mb-6">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.end}
          className="rounded-xl px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
          activeClassName="glass-card !text-foreground"
        >
          {t.label}
        </NavLink>
      ))}
    </nav>
  );
}
