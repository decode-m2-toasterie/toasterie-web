"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { httpsCallable } from "firebase/functions";
import { auth, functions, providers } from "@/lib/firebase";
import { isRole, type Role } from "@/lib/roles";

type AuthContextValue = {
  user: User | null;
  role: Role | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshRole: () => Promise<Role | null>;
  setUserRole: (uid: string, role: Role) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

async function readRole(user: User, forceRefresh = false): Promise<Role | null> {
  const token = await user.getIdTokenResult(forceRefresh);
  return isRole(token.claims.role) ? token.claims.role : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setRole(null);
        setLoading(false);
        return;
      }
      try {
        setRole(await readRole(nextUser));
      } catch {
        setRole(null);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role,
      loading,
      async signInWithEmail(email, password) {
        await signInWithEmailAndPassword(auth, email, password);
      },
      async signInWithGoogle() {
        await signInWithPopup(auth, providers.google);
      },
      async logout() {
        await signOut(auth);
      },
      async refreshRole() {
        if (!auth.currentUser) {
          setRole(null);
          return null;
        }
        const nextRole = await readRole(auth.currentUser, true);
        setRole(nextRole);
        return nextRole;
      },
      async setUserRole(uid, nextRole) {
        const callable = httpsCallable(functions, "setUserRole");
        await callable({ uid, role: nextRole });
        if (auth.currentUser?.uid === uid) {
          const refreshed = await readRole(auth.currentUser, true);
          setRole(refreshed);
        }
      },
    }),
    [user, role, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
