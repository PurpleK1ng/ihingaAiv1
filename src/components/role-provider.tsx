import { useRouterState } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ALL_ROLES, type Role } from "@/lib/roles";

type Ctx = {
  role: Role | null;
  setRole: (r: Role) => void;
  email: string | null;
  setAccount: (email: string, role: Role) => void;
  signOut: () => void;
  mounted: boolean;
};

const RoleCtx = createContext<Ctx>({
  role: null, setRole: () => {}, email: null, setAccount: () => {}, signOut: () => {}, mounted: false,
});

const KEY = "ihinga-role";
const EMAIL_KEY = "ihinga-email";
const DEFAULT_ROLE: Role = "farmer";

function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ALL_ROLES as string[]).includes(value);
}

function getSearchRole(search: unknown): Role | null {
  if (!search || typeof search !== "object") return null;
  const value = (search as Record<string, unknown>).role;
  return isRole(value) ? value : null;
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role | null>(null);
  const [email, setEmailState] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const search = useRouterState({ select: (state) => state.location.search });
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const searchRole = getSearchRole(search);
  const activeRole = searchRole ?? role ?? DEFAULT_ROLE;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY) as Role | null;
      if (isRole(stored)) setRoleState(stored);
      const storedEmail = localStorage.getItem(EMAIL_KEY);
      if (storedEmail) setEmailState(storedEmail);
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    try {
      localStorage.setItem(KEY, activeRole);
    } catch {}

    if (!searchRole && typeof window !== "undefined") {
      const next = new URL(window.location.href);
      next.searchParams.set("role", activeRole);
      window.history.replaceState(window.history.state, "", `${next.pathname}${next.search}${next.hash}`);
    }
  }, [activeRole, mounted, pathname, searchRole]);

  const setRole = (r: Role) => {
    setRoleState(r);
    try { localStorage.setItem(KEY, r); } catch {}
  };
  const setAccount = (e: string, r: Role) => {
    setRoleState(r); setEmailState(e);
    try {
      localStorage.setItem(KEY, r);
      localStorage.setItem(EMAIL_KEY, e);
    } catch {}
  };
  const signOut = () => {
    setRoleState(null); setEmailState(null);
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(EMAIL_KEY);
    } catch {}
  };

  return (
    <RoleCtx.Provider value={{ role: activeRole, setRole, email, setAccount, signOut, mounted }}>
      {children}
    </RoleCtx.Provider>
  );
}

export const useRole = () => useContext(RoleCtx);