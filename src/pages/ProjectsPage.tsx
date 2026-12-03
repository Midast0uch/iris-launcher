import { HardDrive, Plus, FolderOpen, Shield, Rocket, CheckCircle, Wifi, WifiOff } from "lucide-react";
import { SectionHeader, StatusBadge } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { motion } from "framer-motion";
import { useProjects, useBackendOnline } from "@/hooks/use-iris-backend";
import { irisApi, IRISProject } from "@/lib/iris-api";

const ProjectsPage = () => {
  const { data: online } = useBackendOnline();
  const { data: projectsData } = useProjects();
  const queryClient = useQueryClient();
  const projects: IRISProject[] = projectsData?.projects ?? [];

  const [activeProject, setActiveProject] = useState<string | null>(projectsData?.active_project ?? null);
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [modeApplied, setModeApplied] = useState<string | null>(null);
  const [modeError, setModeError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const selectedProject = projects.find((p) => p.id === (activeProject ?? projects[0]?.id));

  // Selecting a card persists the choice in the backend so it survives a
  // restart. It does NOT move the backend's own checkout — that is the
  // directory IRIS was started from and is shown on the Git page.
  const handleSelect = async (id: string) => {
    setActiveProject(id);
    setSourceError(null);
    try {
      await irisApi.setActiveProject(id);
      await queryClient.invalidateQueries({ queryKey: ["iris", "projects"] });
    } catch (e) {
      setSourceError((e as Error).message);
    }
  };

  // Selecting a card only highlights it. The backend has no endpoint that
  // changes the agent's source repo, so this button changes the MODE only and
  // reports the real result. It never claims a repo is "running".
  const handleActivate = async () => {
    if (!selectedProject) return;
    setBusy(true); setModeError(null); setModeApplied(null);
    try {
      await irisApi.setMode(selectedProject.mode);
      setModeApplied(selectedProject.mode);
    } catch (e) {
      setModeError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition variant="slide-left">
      <div className="space-y-8">
        <SectionHeader
          title="Projects"
          description="Manage IRIS source projects — each with independent mode and path"
          action={
            <div className="flex items-center gap-3">
              {online === false ? (
                <span className="flex items-center gap-1 text-[10px] font-mono text-warning">
                  <WifiOff className="h-3 w-3" />IRIS offline
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-mono text-success">
                  <Wifi className="h-3 w-3" />Live
                </span>
              )}
              <Button variant="outline" size="sm" className="font-mono text-xs" disabled>
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Project
              </Button>
            </div>
          }
        />

        <div className="space-y-3">
          {projects.map((project, i) => {
            const isActive = project.id === (activeProject ?? projects[0]?.id);
            const isSource = project.id === projectsData?.active_project;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, type: "spring" as const, stiffness: 300, damping: 25 }}
                whileHover={{ y: -1, transition: { type: "spring", stiffness: 400, damping: 20 } }}
                className={`glass-card rounded-2xl p-5 cursor-pointer ${isActive ? "border-primary/20" : ""}`}
                onClick={() => void handleSelect(project.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <LiquidIcon color={isActive ? "primary" : "neutral"} size="md" bounce={false}>
                      <HardDrive className="h-5 w-5" />
                    </LiquidIcon>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground">{project.name}</h3>
                        {isActive && <StatusBadge status="dormant" label="SELECTED" />}
                        {isSource && <StatusBadge status="online" label="ACTIVE SOURCE" />}
                        {sourceError && isActive && <span className="text-[10px] font-mono text-destructive">{sourceError}</span>}
                      </div>
                      <p className="text-xs font-mono text-muted-foreground mt-1">{project.path}</p>
                      {project.branch && (
                        <p className="text-[10px] font-mono text-muted-foreground/70 mt-0.5">
                          branch: {project.branch}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono ${
                            project.mode === "developer"
                              ? "liquid-icon-accent text-accent"
                              : "glass-subtle text-secondary-foreground"
                          }`}
                        >
                          <Shield className="h-2.5 w-2.5" />
                          {project.mode.toUpperCase()}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono glass-subtle text-muted-foreground">
                          <FolderOpen className="h-2.5 w-2.5" />
                          {project.driveType.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {projects.length === 0 && (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p className="text-sm text-muted-foreground">
                {online === false ? "IRIS backend is offline — start it to see projects" : "No projects found"}
              </p>
            </div>
          )}
        </div>

        {/* Mode activation — the only real action this page has. */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 25 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <LiquidIcon color={modeApplied ? "success" : "primary"} size="lg" bounce={false}>
                  {modeApplied ? <CheckCircle className="h-6 w-6" /> : <Rocket className="h-6 w-6" />}
                </LiquidIcon>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {modeApplied ? "Mode Active" : "Activate Mode"}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 tracking-wide">
                    {modeApplied
                      ? `${selectedProject.name} · ${modeApplied.toUpperCase()} mode active`
                      : `Selected: ${selectedProject.name} · ${selectedProject.mode.toUpperCase()} mode`}
                  </p>
                  <p className="text-[10px] font-mono text-muted-foreground/70 mt-1">
                    This changes the mode only. It does not switch the agent's source repo.
                  </p>
                  {modeError && <p className="text-xs font-mono text-destructive mt-1">{modeError}</p>}
                </div>
              </div>
              <Button
                onClick={handleActivate}
                className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 px-6"
                size="lg"
                disabled={online === false || busy}
              >
                <Rocket className="h-4 w-4 mr-2" />
                {busy ? "Activating…" : "Activate"}
              </Button>
            </div>
          </motion.div>
        )}

        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Mode Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-2">
              <p className="font-mono text-secondary-foreground font-bold tracking-wide">PERSONAL MODE</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Agent uses IRIS for tasks — unrestricted</li>
                <li>• Reads/writes config/ and skills/</li>
                <li>• src/ writes blocked — always</li>
                <li>• No git or cargo required</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-accent font-bold tracking-wide">DEVELOPER MODE</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Full agent access + source modification</li>
                <li>• src/ writes queued for diff review</li>
                <li>• Every write is a git commit</li>
                <li>• PROJECT.md injected into system prompt</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
