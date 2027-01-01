import type { User } from "firebase/auth";
import {
  addDoc, arrayRemove, arrayUnion, collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where, writeBatch,
  type DocumentReference,
} from "firebase/firestore";
import { db } from "./firebase";
import type { NewPayment, Payment, ReminderSettings } from "./payments";
import type { RateAlert } from "./rateAlerts";

export interface SavedComparison {
  id: string;
  name: string;
  banks: string[];
  metrics: string[];
}

export interface Profile {
  phone: string;
  photo: string;
  reminders: ReminderSettings;
  savedPosts: number[];
  rateAlerts: RateAlert[];
  comparisons: SavedComparison[];
}

export interface Receipt {
  file: string;
  name: string;
}

export const DEFAULT_PROFILE: Profile = {
  phone: "",
  photo: "",
  reminders: { threeDays: true, oneDay: true, dayOf: true, forexAlert: true },
  savedPosts: [],
  rateAlerts: [],
  comparisons: [],
};

const BATCH_SIZE = 400;

/** Firestore holds writes forever while offline, so fail clearly instead of leaving a spinner running. */
function requireOnline() {
  if (!navigator.onLine) throw new Error("You're offline. Connect to the internet and try again.");
}

export const userRef = (uid: string) => doc(db, "users", uid);
export const paymentsRef = (uid: string) => collection(db, "users", uid, "payments");
const receiptRef = (uid: string, paymentId: string) => doc(db, "users", uid, "receipts", paymentId);

export async function saveProfile(uid: string, changes: Partial<Profile>) {
  requireOnline();
  await setDoc(userRef(uid), changes, { merge: true });
}

type ListField = "savedPosts" | "rateAlerts" | "comparisons";

export async function addToList<K extends ListField>(uid: string, field: K, item: Profile[K][number]) {
  requireOnline();
  await setDoc(userRef(uid), { [field]: arrayUnion(item) }, { merge: true });
}

export async function removeFromList<K extends ListField>(uid: string, field: K, item: Profile[K][number]) {
  requireOnline();
  await setDoc(userRef(uid), { [field]: arrayRemove(item) }, { merge: true });
}

export async function addPayments(uid: string, payments: NewPayment[]) {
  requireOnline();
  const batch = writeBatch(db);
  for (const payment of payments) batch.set(doc(paymentsRef(uid)), payment);
  await batch.commit();
}

export async function updatePayment(uid: string, id: string, changes: Partial<NewPayment>) {
  requireOnline();
  const batch = writeBatch(db);
  batch.update(doc(paymentsRef(uid), id), changes);
  await batch.commit();
}

async function deleteAll(refs: DocumentReference[]) {
  for (let i = 0; i < refs.length; i += BATCH_SIZE) {
    const batch = writeBatch(db);
    refs.slice(i, i + BATCH_SIZE).forEach((ref) => batch.delete(ref));
    await batch.commit();
  }
}

export async function deletePayments(uid: string, payments: Payment[]) {
  requireOnline();
  await deleteAll(
    payments.flatMap((p) => [doc(paymentsRef(uid), p.id), ...(p.hasReceipt ? [receiptRef(uid, p.id)] : [])]),
  );
}

export async function saveReceipt(uid: string, paymentId: string, receipt: Receipt) {
  requireOnline();
  const batch = writeBatch(db);
  batch.set(receiptRef(uid, paymentId), receipt);
  batch.update(doc(paymentsRef(uid), paymentId), { hasReceipt: true });
  await batch.commit();
}

export async function deleteReceipt(uid: string, paymentId: string) {
  requireOnline();
  const batch = writeBatch(db);
  batch.delete(receiptRef(uid, paymentId));
  batch.update(doc(paymentsRef(uid), paymentId), { hasReceipt: false });
  await batch.commit();
}

export async function loadReceipt(uid: string, paymentId: string): Promise<Receipt | null> {
  requireOnline();
  return ((await getDoc(receiptRef(uid, paymentId))).data() as Receipt | undefined) ?? null;
}

export async function sendMessage(
  uid: string,
  message: { name: string; email: string; subject: string; message: string },
) {
  requireOnline();
  await addDoc(collection(db, "messages"), { ...message, uid, createdAt: serverTimestamp() });
}

async function loadEverything(uid: string) {
  const [profile, payments, receipts, messages] = await Promise.all([
    getDoc(userRef(uid)),
    getDocs(paymentsRef(uid)),
    getDocs(collection(db, "users", uid, "receipts")),
    getDocs(query(collection(db, "messages"), where("uid", "==", uid))),
  ]);
  return { profile, payments, receipts, messages };
}

export async function exportUserData(user: User) {
  requireOnline();
  const { profile, payments, receipts, messages } = await loadEverything(user.uid);
  return {
    account: { name: user.displayName, email: user.email, createdAt: user.metadata.creationTime },
    profile: profile.data() ?? {},
    payments: payments.docs.map((d) => ({ id: d.id, ...d.data() })),
    receipts: receipts.docs.map((d) => ({ paymentId: d.id, ...d.data() })),
    messages: messages.docs.map((d) => {
      const { createdAt, ...rest } = d.data();
      return { ...rest, sentAt: createdAt?.toDate().toISOString() };
    }),
  };
}

export async function deleteUserData(uid: string) {
  requireOnline();
  const { profile, payments, receipts, messages } = await loadEverything(uid);
  await deleteAll([...receipts.docs, ...payments.docs, ...messages.docs, profile].map((d) => d.ref));
}
