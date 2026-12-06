import { useEffect, useState } from "react";
import { User, Code2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { SectionHeader } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { ThemeToggle } from "@/components/dashboard/ThemeToggle";
import { useApp, type AppMode } from "@/contexts/AppContext";
import { irisApi } from "@/lib/iris-api";
import { useBackendStatus } from "@/hooks/use-backend-status";

const MODES = [
  {
    id: "personal" as const,
    title: "Personal Mode",
    icon: User,
    color: "success" as const,
    copy: "Standard agent with curated skills. Network access is restricted by default. Ideal for daily use and personal tasks.",
  },
  {
    id: "developer" as const,
    title: "Developer Mode",
    icon: Code2,
    color: "accent" as const,
    copy: "Full source access, git integration, diff review, and rebuild pipeline.",
  },
];

const SettingsPage = () => {
  const { mode, setMode } = useApp();
  const { label: statusLabel } = useBackendStatus();
  const [busy, setBusy] = useState<AppMode>(null);
  const [version, setVersion] = useState("dev build");

  useEffect(() => {
    let cancelled = false;
    import("@tauri-apps/api/app")
      .then((m) => m.getVersion())
      .then((v) => { if (!cancelled && v) setVersion(v); })
      .catch(() => { /* outside Tauri: keep "dev build" */ });
    return () => { cancelled = true; };
  }, []);

  // Backend first: the local mode changes only after the backend accepts it.
  const select = async (next: "personal" | "developer") => {
    if (next === mode || busy) return;
    setBusy(next);
    try {
      await irisApi.setMode(next);
      setMode(next);
    } catch (e) {
      toast.error(`Could not switch mode: ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <PageTransition variant="fade">
      <div className="space-y-8">
        <SectionHeader title="Settings" description="Mode, appearance and about" />

        <section className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Mode</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <motion.button
                  key={m.id}
                  onClick={() => select(m.id)}
                  disabled={!!busy}
                  className={`glass-card rounded-2xl p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60 ${active ? "ring-2 ring-primary/40" : ""}`}
                  whileHover={{ y: -3, transition: { type: "spring", stiffness: 400, damping: 20 } }}
                  whileTap={{ scale: 0.98 }}
                >
                  <LiquidIcon color={m.color} size="lg" className="mb-4">
                    <m.icon className="h-6 w-6" />
                  </LiquidIcon>
                  <h3 className="text-base font-semibold text-foreground mb-1.5 tracking-tight">{m.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed tracking-wide">{m.copy}</p>
                  <div className="flex items-center gap-1 text-xs font-mono text-primary">
                    {active ? (<><Check className="h-3 w-3" /><span>Active</span></>) : busy === m.id ? <span>Switching…</span> : <span>Select</span>}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">Appearance</p>
          <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
            <span className="text-sm text-foreground">Theme (light or dark)</span>
            <ThemeToggle />
          </div>
        </section>

        <section className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">About</p>
          <div className="glass-card rounded-2xl p-5 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Version</span><span className="font-mono text-foreground">{version}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Backend</span><span className="font-mono text-foreground">{statusLabel}</span></div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default SettingsPage;
