import { useState, useEffect } from "react";
import {
  Network, CheckCircle, RefreshCw, Signal, Smartphone,
  Copy, Shield, Download, Play
} from "lucide-react";
import { SectionHeader, StatusBadge, DataRow } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { motion } from "framer-motion";
import { irisApi, type NetworkStatus } from "@/lib/iris-api";

const TailscalePage = () => {
  const [status, setStatus] = useState<NetworkStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const data = await irisApi.getNetworkStatus();
      setStatus(data);
      setError(null);
    } catch (err) {
      setError(`Could not read Tailscale status: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text).catch(() => setError("Could not copy to the clipboard"));
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const isConnected = status?.tailscale.connected ?? false;
  const detectedState = status?._detected_state ?? "not_installed";
  const isStopped = detectedState === "stopped";
  const isNotConnected = detectedState === "not_connected";
  const isNotInstalled = detectedState === "not_installed";
  const urls = status?.urls ?? {};
  const chatUrl = urls.chat ?? "";
  const launcherUrl = urls.launcher ?? "";
  const machineName = status?.tailscale.machine_name ?? "";
  const tailnetName = status?.tailscale.tailnet_name ?? "";
  const ip = status?.tailscale.ip ?? "";

  // Use Tailscale IP so phone can reach from anywhere
  const launcherQrUrl = urls.tailscale_magicdns ?? launcherUrl;
  const widgetQrUrl = urls.widget_tailscale ?? urls.widget_magicdns ?? chatUrl;

  // Every item is derived from the detected state; nothing here is assumed.
  const setupSteps = [
    { label: "Tailscale is installed on this PC", done: !isNotInstalled },
    { label: "Tailscale service is running", done: !isNotInstalled && !isStopped },
    { label: "This PC is on the tailnet", done: isConnected },
    { label: "A phone link is available", done: isConnected && !!widgetQrUrl },
  ];

  return (
    <PageTransition variant="fade">
      <div className="space-y-8">
        <SectionHeader
          title="Tailscale Network"
          description="Mesh VPN connectivity — access IRIS from your phone"
          action={
            <Button variant="outline" size="sm" onClick={fetchStatus} className="font-mono text-xs" disabled={loading}>
              <RefreshCw className={`h-3 w-3 mr-1 ${loading ? "animate-spin" : ""}`} />Refresh
            </Button>
          }
        />

        {error && (
          <div className="glass-card rounded-2xl p-4 border-destructive/20">
            <p className="text-xs font-mono text-destructive">{error}</p>
          </div>
        )}

        {/* Status badges */}
        <div className="flex flex-wrap gap-2">
          <StatusBadge
            status={isConnected ? "online" : isStopped ? "warning" : "offline"}
            label={isConnected ? "TAILSCALE ACTIVE" : isStopped ? "TAILSCALE STOPPED" : isNotConnected ? "TAILSCALE NOT CONNECTED" : "TAILSCALE NOT INSTALLED"}
          />
          {isConnected && <StatusBadge status="online" label="WIREGUARD ENCRYPTED" />}
        </div>

        {/* Not connected states */}
        {!isConnected && !loading && (() => {
          if (isStopped) {
            return (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center py-12"
              >
                <LiquidIcon color="warning" size="xl" bounce className="mb-6">
                  <Network className="h-10 w-10" />
                </LiquidIcon>
                <h2 className="text-lg font-semibold text-foreground mb-2">Tailscale Service Stopped</h2>
                <p className="text-sm text-muted-foreground text-center max-w-sm mb-6 tracking-wide">
                  Tailscale is installed but the service is not running.
                  Start it to enable mesh VPN connectivity.
                </p>
                <Button
                  className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                  size="lg"
                  onClick={async () => {
                    try {
                      const r = await irisApi.startTailscale();
                      if (!r.started) setError(`Could not start Tailscale: ${r.error ?? "unknown error"}`);
                      await fetchStatus();
                    } catch (err) {
                      setError(`Could not start Tailscale: ${err instanceof Error ? err.message : String(err)}`);
                    }
                  }}
                >
                  <Play className="h-4 w-4 mr-2" />Start Tailscale
                </Button>
              </motion.div>
            );
          }
          if (isNotConnected) {
            return (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center py-12"
              >
                <LiquidIcon color="warning" size="xl" bounce className="mb-6">
                  <Network className="h-10 w-10" />
                </LiquidIcon>
                <h2 className="text-lg font-semibold text-foreground mb-2">Tailscale Not Connected</h2>
                <p className="text-sm text-muted-foreground text-center max-w-sm tracking-wide">
                  Tailscale is running but this PC is not signed in to a tailnet.
                  Open the Tailscale app and sign in.
                </p>
              </motion.div>
            );
          }
          return (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center py-12"
            >
              <LiquidIcon color="primary" size="xl" bounce className="mb-6">
                <Network className="h-10 w-10" />
              </LiquidIcon>
              <h2 className="text-lg font-semibold text-foreground mb-2">Tailscale Not Installed</h2>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-6 tracking-wide">
                Install Tailscale to create an encrypted mesh network between your devices.
                Your phone will be able to access IRIS from anywhere.
              </p>
              <a href="https://tailscale.com/download" target="_blank" rel="noopener noreferrer">
                <Button className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 px-8" size="lg">
                  <Download className="h-4 w-4 mr-2" />Install Tailscale
                </Button>
              </a>
              <p className="text-[10px] text-muted-foreground mt-4 font-mono tracking-wider">
                WireGuard® · Zero-config mesh · MagicDNS
              </p>
            </motion.div>
          );
        })()}

        {/* Setup wizard + QR codes */}
        {isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Auto-detected status card */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
                <LiquidIcon color="primary" size="sm"><Signal className="h-4 w-4" /></LiquidIcon>
                Connection Details
              </h3>
              <DataRow label="Machine" value={machineName || "—"} />
              {tailnetName && <DataRow label="Tailnet" value={tailnetName} />}
              {ip && <DataRow label="Tailscale IP" value={ip} />}
              <DataRow label="Protocol" value="WireGuard" />
              <DataRow label="Agent Chat" value={widgetQrUrl.replace("http://", "")} />
              <DataRow label="Launcher" value={launcherQrUrl.replace("http://", "")} />
            </div>

            {/* Step-by-step checklist */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-3">
                <LiquidIcon color="success" size="sm"><CheckCircle className="h-4 w-4" /></LiquidIcon>
                Setup Checklist
              </h3>
              <div className="space-y-3">
                {setupSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {step.done ? (
                      <CheckCircle className="h-4 w-4 text-success shrink-0" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-muted-foreground/30 shrink-0" />
                    )}
                    <span className={`text-xs ${step.done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* QR Codes + URLs */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
                <LiquidIcon color="primary" size="sm"><Smartphone className="h-4 w-4" /></LiquidIcon>
                Open IRIS on Your Phone
              </h3>

              {/* Primary: Widget (Spotlight Chat) — interact with agent right away */}
              <div className="flex flex-col items-center mb-8">
                <p className="text-xs font-mono text-primary mb-3 tracking-wider uppercase">Chat with IRIS</p>
                {widgetQrUrl && (
                  <img
                    src={irisApi.getQRCodeUrl(widgetQrUrl)}
                    alt="QR code for IRIS Agent Chat via Tailscale"
                    className="w-48 h-48 rounded-xl border border-border mb-3"
                  />
                )}
                <p className="text-[10px] text-muted-foreground mb-2 font-mono">{widgetQrUrl}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs font-mono"
                  onClick={() => handleCopy(widgetQrUrl, "widgetQrUrl")}
                >
                  <Copy className="h-3 w-3 mr-1" />
                  {copied === "widgetQrUrl" ? "Copied!" : "Copy URL"}
                </Button>
                <p className="text-[9px] text-muted-foreground mt-2 font-mono tracking-wider">
                  Opens IRIS in full-screen chat — start talking right away
                </p>
              </div>

              {/* Secondary: Launcher */}
              <div className="flex flex-col items-center pt-6 border-t border-border">
                <p className="text-xs font-mono text-muted-foreground mb-3 tracking-wider uppercase">Launcher Settings</p>
                {launcherQrUrl && (
                  <img
                    src={irisApi.getQRCodeUrl(launcherQrUrl)}
                    alt="QR code for IRIS Launcher via Tailscale"
                    className="w-32 h-32 rounded-xl border border-border mb-3"
                  />
                )}
                <p className="text-[10px] text-muted-foreground mb-2 font-mono">{launcherQrUrl}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs font-mono"
                  onClick={() => handleCopy(launcherQrUrl, "launcher")}
                >
                  <Copy className="h-3 w-3 mr-1" />
                  {copied === "launcher" ? "Copied!" : "Copy URL"}
                </Button>
                <p className="text-[9px] text-muted-foreground mt-2 font-mono tracking-wider">
                  Opens the IRIS dashboard — mode, identity, settings
                </p>
              </div>

              <p className="text-[10px] text-muted-foreground text-center mt-4 font-mono">
                Backend API on port 8090
              </p>
            </div>

            {/* Security reassurance */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <LiquidIcon color="warning" size="sm" bounce={false}><Shield className="h-4 w-4" /></LiquidIcon>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold text-foreground text-sm">Private Network Only</p>
                  <p className="tracking-wide">
                    Only devices on your tailnet can reach these URLs. Traffic is encrypted end-to-end via WireGuard.
                    No traffic passes through central servers. Your phone and PC communicate directly.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
};

export default TailscalePage;
