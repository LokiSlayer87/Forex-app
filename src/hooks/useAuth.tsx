import { createContext, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, GoogleAuthProvider, onIdTokenChanged,
  reauthenticateWithCredential, reauthenticateWithPopup, sendEmailVerification, sendPasswordResetEmail,
  signInWithEmailAndPassword, signInWithPopup, signOut, updatePassword, updateProfile, verifyBeforeUpdateEmail,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { deleteUserData } from "@/lib/userStore";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  /** False for people who only sign in with Google. */
  hasPassword: boolean;
  createdAt?: string;
  lastSignIn?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  changeName: (name: string) => Promise<void>;
  changeEmail: (password: string, email: string) => Promise<void>;
  changePassword: (current: string, next: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  /** People without a password confirm with Google instead. */
  deleteAccount: (password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

const readUser = (): User | null => {
  const current = auth.currentUser;
  return current && {
    id: current.uid,
    name: current.displayName || "Student",
    email: current.email ?? "",
    emailVerified: current.emailVerified,
    hasPassword: current.providerData.some((p) => p.providerId === EmailAuthProvider.PROVIDER_ID),
    createdAt: current.metadata.creationTime,
    lastSignIn: current.metadata.lastSignInTime,
  };
};

const requireUser = () => {
  if (!auth.currentUser) throw new Error("Sign in again to continue.");
  return auth.currentUser;
};

const googleProvider = () => new GoogleAuthProvider().setCustomParameters({ prompt: "select_account" });

const confirmPassword = async (password: string) => {
  const current = requireUser();
  await reauthenticateWithCredential(current, EmailAuthProvider.credential(current.email!, password));
  return current;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);
  const signingUp = useRef(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    // Email verification happens in another tab, so pick it up when the person comes back.
    const refresh = () => {
      const current = auth.currentUser;
      if (document.visibilityState === "visible" && current && !current.emailVerified) {
        current.reload().then(() => setUser(readUser())).catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", refresh);
    const unsubscribe = onIdTokenChanged(auth, () => {
      // Firebase signs a new account in before its name is saved. Wait for the name.
      if (signingUp.current) return;
      setUser(readUser());
      setIsLoading(false);
    });
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextType>(() => ({
    user,
    isAuthenticated: !!user,
    isLoading,
    login: async (email, password) => {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    },
    loginWithGoogle: async () => {
      await signInWithPopup(auth, googleProvider());
    },
    signup: async (name, email, password) => {
      signingUp.current = true;
      try {
        const { user: created } = await createUserWithEmailAndPassword(auth, email.trim(), password);
        // The account works without these, so a failure must not fail the sign-up.
        await updateProfile(created, { displayName: name.trim() }).catch(() => undefined);
        sendEmailVerification(created).catch(() => undefined);
      } finally {
        signingUp.current = false;
        setUser(readUser());
      }
    },
    logout: () => signOut(auth),
    resetPassword: async (email) => {
      try {
        await sendPasswordResetEmail(auth, email.trim());
      } catch (error) {
        // Don't reveal whether an account exists.
        if ((error as { code?: string }).code !== "auth/user-not-found") throw error;
      }
    },
    changeName: async (name) => {
      await updateProfile(requireUser(), { displayName: name.trim() });
      setUser(readUser());
    },
    changeEmail: async (password, email) => verifyBeforeUpdateEmail(await confirmPassword(password), email.trim()),
    changePassword: async (current, next) => updatePassword(await confirmPassword(current), next),
    resendVerification: () => sendEmailVerification(requireUser()),
    deleteAccount: async (password) => {
      const current = requireUser();
      if (readUser()?.hasPassword) await confirmPassword(password);
      else await reauthenticateWithPopup(current, googleProvider());
      await deleteUserData(current.uid);
      await deleteUser(current);
    },
  }), [user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
