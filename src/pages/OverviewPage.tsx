import { Activity, Cpu, HardDrive, Radio, Shield, Clock, Play, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { irisApi } from "@/lib/iris-api";
import { MetricCard, SectionHeader, StatusBadge, DataRow } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { AgentOrb } from "@/components/dashboard/AgentOrb";
import { toast } from "@/hooks/use-toast";
import { useUptime } from "@/hooks/use-uptime";
import { useIRISStatus } from "@/hooks/use-iris-status";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { useApp } from "@/contexts/AppContext";
import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
} as const;

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 25 } },
};

const OverviewPage = () => {
  const { identity, mode } = useApp();
  const { launcher, git, online, loading } = useIRISStatus();
  const uptime = useUptime(0);
  const [launchingWidget, setLaunchingWidget] = useState(false);
  const [source, setSource] = useState<{ path: string; repo: string | null; is_backend_repo: boolean } | null>(null);
  useEffect(() => { irisApi.getSourceInfo().then(setSource).catch(() => {}); }, []);

  const handleLaunchWidget = async () => {
    setLaunchingWidget(true);
    try {
      // The widget is a WINDOW of this same Tauri app, so showing it is an IPC
      // call, not a navigation.
      //
      // This used to be `window.open(url, "_blank")`, from when the widget was
      // a separate browser app. Tauri intercepts window.open, so inside the
      // launcher window the button did NOTHING AT ALL — no error, no tab, no
      // widget. It looked broken in the most confusing way possible, because
      // the status dot beside it was green (that reports the backend, which was
      // fine) and the click had no visible effect.
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("launch_widget");
      toast({ title: "IRIS Widget", description: "Bringing the widget forward" });
    } catch (err) {
      // Not inside Tauri — someone has the launcher open in a plain browser.
      // A tab is the only thing that can work there, and the mode rides in the
      // url because there is no shared backend session to read it from.
      try {
        const baseUrl = import.meta.env.VITE_IRIS_APP_URL || "http://localhost:3000";
        const url = mode ? `${baseUrl}?mode=${mode}` : baseUrl;
        window.open(url, "_blank");
        toast({ title: "Opening IRIS Widget", description: url });
      } catch {
        toast({
          title: "Launch failed",
          description: String(err),
          variant: "destructive",
        });
      }
    } finally {
      // Small delay so the spinner is visible even on instant spawns
      setTimeout(() => setLaunchingWidget(false), 1500);
    }
  };

  const agentActive = launcher?.agentActive ?? false;
  const driveConnected = launcher?.driveConnected ?? false;
  const pendingWriteCount = launcher?.pendingWrites ?? 0;
  const version = launcher?.version ?? "—";
  const sourceValid = launcher?.sourceValid ?? false;

  return (
    <PageTransition variant="blur">
      <div className="space-y-8">
        <SectionHeader
          title="System Overview"
          description="IRIS backend status and diagnostics"
          action={
            <div className="flex items-center gap-3">
              <AgentOrb active={agentActive} size="md" />
              <motion.button
                onClick={handleLaunchWidget}
                disabled={launchingWidget}
                whileHover={!launchingWidget ? { y: -1, transition: { type: "spring", stiffness: 400, damping: 22 } } : undefined}
                whileTap={!launchingWidget ? { scale: 0.97 } : undefined}
                className="glass-card inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-mono uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
              >
                <LiquidIcon
                  color={launchingWidget ? "primary" : "accent"}
                  size="sm"
                  bounce={!launchingWidget}
                  className="!h-6 !w-6"
                >
                  {launchingWidget ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                </LiquidIcon>
                <span>{launchingWidget ? "Launching" : "Launch Widget"}</span>
              </motion.button>
            </div>
          }
        />

        <motion.div className="flex flex-wrap gap-2" variants={stagger} initial="hidden" animate="show">
          <StatusBadge status={online ? "online" : "offline"} label={online ? "BACKEND ONLINE" : "BACKEND OFFLINE"} />
          <StatusBadge status={agentActive ? "online" : "offline"} label={agentActive ? "AGENT ACTIVE" : "AGENT IDLE"} />
          <StatusBadge status={driveConnected ? "online" : "warning"} label={driveConnected ? "DRIVE OK" : "DRIVE DISCONNECTED"} />
          {pendingWriteCount > 0 && (
            <StatusBadge status="warning" label={`${pendingWriteCount} PENDING WRITES`} />
          )}
        </motion.div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" variants={stagger} initial="hidden" animate="show">
          <MetricCard
            label="Mode"
            value={(mode || "personal").toUpperCase()}
            icon={<Shield className="h-4 w-4" />}
            accent={mode === "developer" ? "accent" : "primary"}
            subtitle={`${mode === "developer" ? "Developer" : "Personal"} mode`}
          />
          <MetricCard
            label="Uptime"
            value={launcher?.uptime ?? uptime}
            icon={<Clock className="h-4 w-4" />}
            accent="success"
            subtitle="Backend uptime"
          />
          <MetricCard
            label="Pending Reviews"
            value={pendingWriteCount}
            icon={<Activity className="h-4 w-4" />}
            accent={pendingWriteCount > 0 ? "warning" : "success"}
            subtitle="Diff reviews queued"
          />
          <MetricCard
            label="Node ID"
            value={identity ? identity.nodeId.slice(0, 8) : "—"}
            icon={<Radio className="h-4 w-4" />}
            accent="primary"
            subtitle="Post-quantum identity"
          />
        </motion.div>

        <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-6" variants={stagger} initial="hidden" animate="show">
          <motion.div variants={item} className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
              <LiquidIcon color="primary" size="sm"><Cpu className="h-4 w-4" /></LiquidIcon>
              System Health
            </h3>
            <div className="space-y-0">
              <DataRow label="Source Valid" value={loading ? "…" : online ? (sourceValid ? "✓ Valid" : "✗ Invalid") : "Backend offline"} />
              <DataRow label="Drive Status" value={loading ? "…" : online ? (driveConnected ? "Connected" : "Disconnected") : "Backend offline"} />
              <DataRow label="Version" value={loading ? "…" : online ? version : "Backend offline"} />
              <DataRow label="Biometric" value={loading ? "…" : online ? (identity ? "Active (TPM)" : "No identity") : "Backend offline"} />
              <DataRow label="Backend" value={loading ? "Connecting…" : online ? "Online" : "Offline"} />
            </div>
          </motion.div>

          <motion.div variants={item} className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
              <LiquidIcon color="primary" size="sm"><HardDrive className="h-4 w-4" /></LiquidIcon>
              Git Status
            </h3>
            <div className="space-y-0">
              {source && (
                <DataRow label="Agent Source" value={source.repo ?? (source.is_backend_repo ? "IRIS install folder" : source.path)} />
              )}
              <DataRow label="Branch" value={loading ? "…" : online ? (git?.branch ?? "—") : "Backend offline"} />
              <DataRow label="State" value={loading ? "…" : online ? (git ? (git.clean ? "Clean" : "Uncommitted changes") : "—") : "Backend offline"} />
              <DataRow label="Last Commit" value={loading ? "…" : online ? (git?.lastCommit ?? "—") : "Backend offline"} />
              <DataRow label="Message" value={loading ? "…" : online ? (git?.lastCommitMessage
                ? <span className="text-xs truncate max-w-[200px] inline-block">{git.lastCommitMessage}</span>
                : "—"
              ) : "Backend offline"} />
              <DataRow label="Last Good" value={loading ? "…" : online ? (git?.lastGoodCommit ?? "—") : "Backend offline"} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default OverviewPage;
