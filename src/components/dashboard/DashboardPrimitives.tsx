import { ReactNode } from "react";
import { motion } from "framer-motion";

interface StatusBadgeProps {
  status: "online" | "offline" | "warning" | "dormant";
  label: string;
}

/**
 * One status token per state, as a CSS VARIABLE NAME.
 *
 * Everything the badge draws — dot, glow, rim, text — is derived from this one
 * variable, so a badge cannot end up with a green dot and a grey label, and it
 * follows whatever theme is active instead of carrying its own colours.
 *
 * It used to hardcode the glow as light-theme HSLs (`152 55% 35%` for online —
 * a DARK green), which disappeared against a dark ground.
 */
const STATUS_TONE: Record<StatusBadgeProps["status"], string> = {
  online: "--success",
  offline: "--destructive",
  warning: "--warning",
  dormant: "--muted-foreground",
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const tone = STATUS_TONE[status];
  const pulseAnimation = status === "warning" || status === "online";

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full px-2.5 py-1"
      style={{
        // Chip treatment lifted from the AmbientCrawlTier counter: a dark well
        // with a coloured rim. It gives the badge an edge of its own so the
        // state reads even at a glance, rather than three dots floating on the
        // page background.
        background: "hsl(var(--card))",
        border: `1px solid hsl(var(${tone}) / 0.38)`,
      }}
      role="status"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
        className="relative flex h-2.5 w-2.5 items-center justify-center"
      >
        {/* Outer pulse ring */}
        {pulseAnimation && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: `hsl(var(${tone}))` }}
            animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
            transition={{
              duration: status === "warning" ? 1.5 : 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
        {/* Core light */}
        <div
          className="relative h-2.5 w-2.5 rounded-full"
          style={{
            background: `hsl(var(${tone}))`,
            boxShadow: `0 0 8px hsl(var(${tone}) / 0.9), 0 0 18px hsl(var(${tone}) / 0.45), inset 0 0 3px hsl(0 0% 100% / 0.55)`,
          }}
        />
      </motion.div>
      {/* The LABEL carries the state too. A 10px dot was the only cue before,
          which is not enough to answer "is it on?" at a glance — and it left
          nothing at all for anyone who cannot separate the hues. */}
      <span
        className="text-[10px] font-mono font-semibold tracking-wider uppercase"
        style={{ color: `hsl(var(${tone}))` }}
      >
        {label}
      </span>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  accent?: "primary" | "success" | "warning" | "destructive" | "accent";
  subtitle?: string;
}

export function MetricCard({ label, value, icon, accent = "primary", subtitle }: MetricCardProps) {
  const valueColors = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    destructive: "text-destructive",
    accent: "text-accent",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 20 } }}
      className="glass-card rounded-2xl p-5 group"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
        {icon && (
          <motion.span
            className="text-muted-foreground group-hover:text-foreground transition-colors duration-300"
            whileHover={{ rotate: 8, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            {icon}
          </motion.span>
        )}
      </div>
      <p className={`text-2xl font-semibold font-mono tracking-tight ${valueColors[accent]}`}>{value}</p>
      {subtitle && <p className="text-[11px] text-muted-foreground mt-1.5 tracking-wide">{subtitle}</p>}
    </motion.div>
  );
}

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center justify-between mb-8"
    >
      <div>
        <h1 className="text-xl font-semibold text-foreground tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-1.5 tracking-wide">{description}</p>}
      </div>
      {action}
    </motion.div>
  );
}

interface DataRowProps {
  label: string;
  value: ReactNode;
  mono?: boolean;
}

export function DataRow({ label, value, mono = true }: DataRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0 group/row">
      <span className="text-xs text-muted-foreground tracking-wide">{label}</span>
      <span className={`text-sm ${mono ? "font-mono" : ""} text-foreground group-hover/row:text-primary transition-colors duration-200`}>{value}</span>
    </div>
  );
}
