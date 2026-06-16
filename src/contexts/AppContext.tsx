import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";

export interface IdentityData {
  nodeId: string;
  publicKey: string;
  createdAt: string;
}

export type AppMode = "personal" | "developer" | null;

interface AppContextType {
  identity: IdentityData | null;
  setIdentity: (id: IdentityData | null) => void;
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  clearIdentity: () => void;
  gitHubConnected: boolean;
  setGitHubConnected: (connected: boolean) => void;
  isHydrated: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize with safe defaults — defer localStorage parse to useEffect
  const [identity, setIdentityState] = useState<IdentityData | null>(null);
  const [mode, setModeState] = useState<AppMode>(null);
  const [gitHubConnected, setGitHubConnectedState] = useState<boolean>(false);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const storedIdentity = localStorage.getItem("iris-identity");
      if (storedIdentity) {
        setIdentityState(JSON.parse(storedIdentity));
      }
    } catch {
      // Corrupt entry — ignore and keep null
    }

    try {
      const storedMode = localStorage.getItem("iris-mode") as AppMode;
      if (storedMode) {
        setModeState(storedMode);
      }
    } catch {
      // Corrupt entry — ignore and keep null
    }

    try {
      const storedGitHub = localStorage.getItem("iris-github-connected") === "true";
      setGitHubConnectedState(storedGitHub);
    } catch {
      // Corrupt entry — ignore and keep false
    }

    setIsHydrated(true);
  }, []);

  const setIdentity = useCallback((id: IdentityData | null) => {
    setIdentityState(id);
    if (id) {
      localStorage.setItem("iris-identity", JSON.stringify(id));
    } else {
      localStorage.removeItem("iris-identity");
    }
  }, []);

  const setMode = useCallback((m: AppMode) => {
    setModeState(m);
    if (m) {
      localStorage.setItem("iris-mode", m);
    } else {
      localStorage.removeItem("iris-mode");
    }
  }, []);

  const clearIdentity = useCallback(() => {
    setIdentityState(null);
    localStorage.removeItem("iris-identity");
  }, []);

  const setGitHubConnected = useCallback((connected: boolean) => {
    setGitHubConnectedState(connected);
    if (connected) {
      localStorage.setItem("iris-github-connected", "true");
    } else {
      localStorage.removeItem("iris-github-connected");
    }
  }, []);

  return (
    <AppContext.Provider value={{ identity, setIdentity, mode, setMode, clearIdentity, gitHubConnected, setGitHubConnected, isHydrated }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
