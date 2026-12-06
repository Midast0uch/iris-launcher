import { Fingerprint, FolderGit2, LayoutDashboard, Settings } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useApp } from "@/contexts/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
    SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { useBackendStatus } from "@/hooks/use-backend-status";

const items = [
  { title: "Home", url: "/", icon: LayoutDashboard },
  { title: "IRIS Source", url: "/source", icon: FolderGit2, devOnly: true },
  { title: "Identity", url: "/identity", icon: Fingerprint },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { mode } = useApp();
  const navigate = useNavigate();
  const { online: isOnline, label: statusLabel, state: backendState } = useBackendStatus();
  const dotClass = isOnline ? "bg-success" : backendState === "offline" ? "bg-destructive" : "bg-warning";

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="p-4">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <motion.div
              className="h-9 w-9 rounded-xl liquid-icon liquid-icon-primary flex items-center justify-center"
              whileHover={{ scale: 1.08, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <span className="font-mono text-sm font-bold text-primary">IR</span>
            </motion.div>
            <div>
              <h2 className="text-sm font-semibold text-foreground tracking-tight">IRIS Home</h2>
              <p className="text-[10px] text-muted-foreground tracking-wide">
                {mode === "developer" ? "Developer" : "Personal"}
              </p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="flex justify-center">
            <motion.div
              className="h-9 w-9 rounded-xl liquid-icon liquid-icon-primary flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <span className="font-mono text-xs font-bold text-primary">IR</span>
            </motion.div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.filter((item) => !item.devOnly || mode === "developer").map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground rounded-xl transition-all duration-200"
                      activeClassName="bg-sidebar-accent text-foreground font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span className="text-sm tracking-wide">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed && (
          <div className="space-y-3">
            <button
              onClick={() => navigate("/settings")}
              className="flex items-center gap-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors w-full tracking-wide"
            >
              <Settings className="h-3 w-3" />
              <span>Switch Mode</span>
            </button>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <motion.div
                className={`h-2 w-2 rounded-full ${dotClass}`}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span>{statusLabel}</span>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="flex justify-center">
            <motion.div
              className={`h-2 w-2 rounded-full ${dotClass}`}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
