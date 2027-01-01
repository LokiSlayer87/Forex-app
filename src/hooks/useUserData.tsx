import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { onSnapshot } from "firebase/firestore";
import { errorMessage } from "@/lib/errors";
import type { Payment } from "@/lib/payments";
import { DEFAULT_PROFILE, paymentsRef, type Profile, userRef } from "@/lib/userStore";
import { useAuth } from "./useAuth";

interface UserData {
  uid: string | null;
  profile: Profile;
  payments: Payment[];
  /** False until the first load finishes, so pages don't flash an empty state. */
  ready: boolean;
  error: string | null;
}

const EMPTY: UserData = { uid: null, profile: DEFAULT_PROFILE, payments: [], ready: false, error: null };
const UserDataContext = createContext<UserData>(EMPTY);

export const useUserData = () => useContext(UserDataContext);

/** Keeps the signed-in person's data live: a change on one device shows up on the others. */
export const UserDataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const uid = user?.id ?? null;
  const [profile, setProfile] = useState<Profile | null>(null);
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) return;
    const fail = (e: unknown) => setError(errorMessage(e));
    const stopProfile = onSnapshot(userRef(uid), (snapshot) => {
      const data = snapshot.data() as Partial<Profile> | undefined;
      setProfile({
        ...DEFAULT_PROFILE,
        ...data,
        reminders: { ...DEFAULT_PROFILE.reminders, ...data?.reminders },
      });
    }, fail);
    const stopPayments = onSnapshot(paymentsRef(uid), (snapshot) => {
      setPayments(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Payment));
    }, fail);
    return () => {
      stopProfile();
      stopPayments();
      setProfile(null);
      setPayments(null);
      setError(null);
    };
  }, [uid]);

  const value = useMemo<UserData>(
    () => ({
      uid,
      profile: profile ?? DEFAULT_PROFILE,
      payments: payments ?? [],
      ready: profile !== null && payments !== null,
      error,
    }),
    [uid, profile, payments, error],
  );

  return <UserDataContext.Provider value={value}>{children}</UserDataContext.Provider>;
};
