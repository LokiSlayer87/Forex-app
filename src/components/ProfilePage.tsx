import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, Camera, Shield, Trash2 } from "lucide-react";
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import PageShell from "@/components/layout/PageShell";
import UserAvatar from "@/components/navigation/UserAvatar";
import { useAuth } from "@/hooks/useAuth";
import { useUserData } from "@/hooks/useUserData";
import { errorMessage, isCancelled } from "@/lib/errors";
import { prepareAvatar } from "@/lib/files";
import { saveProfile } from "@/lib/userStore";

const CARD = "bg-card/80 backdrop-blur-sm shadow-lg border-0";

const PersonalInfo = ({ onChangeEmail }: { onChangeEmail: () => void }) => {
  const { user, changeName } = useAuth();
  const { uid, profile } = useUserData();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(profile.phone);
  const [saving, setSaving] = useState(false);
  const changed = name.trim() !== user?.name || phone.trim() !== profile.phone;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !name.trim()) return;
    setSaving(true);
    try {
      if (phone.trim() !== profile.phone) await saveProfile(uid, { phone: phone.trim() });
      if (name.trim() !== user?.name) await changeName(name);
      toast.success("Profile saved");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" autoComplete="name" maxLength={80} required value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <div className="flex gap-2">
          <Input id="email" value={user?.email ?? ""} readOnly className="bg-muted text-muted-foreground" />
          {user?.hasPassword && <Button type="button" variant="outline" onClick={onChangeEmail}>Change</Button>}
        </div>
        {!user?.hasPassword && <p className="text-xs text-muted-foreground">This is the Google account you sign in with.</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone (Optional)</Label>
        <Input id="phone" type="tel" autoComplete="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <Button type="submit" disabled={!changed || saving || !name.trim()}>{saving ? "Saving…" : "Save Changes"}</Button>
    </form>
  );
};

const ProfilePage = () => {
  const { user, changeEmail, deleteAccount } = useAuth();
  const { uid, profile, ready } = useUserData();
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [dialog, setDialog] = useState<"email" | "delete" | null>(null);
  const [password, setPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const open = (next: typeof dialog) => {
    setPassword("");
    setNewEmail("");
    setDialog(next);
  };

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      if (!isCancelled(error)) toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const handlePhoto = (file: File | undefined) => file && uid && run(async () => {
    await saveProfile(uid, { photo: await prepareAvatar(file) });
    toast.success("Photo updated");
  });

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      await changeEmail(password, newEmail);
      setDialog(null);
      toast.success("Check your new inbox", { description: `Open the link we sent to ${newEmail} to finish the change.` });
    });
  };

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      await deleteAccount(password);
      navigate("/index", { replace: true });
      toast.success("Your account and data were deleted");
    });
  };

  return (
    <PageShell narrow title="My Profile" description="Manage your personal information and account settings.">
      <Card className={CARD}>
        <CardContent className="p-6 flex items-center gap-5">
          <div className="relative shrink-0">
            <UserAvatar className="h-20 w-20 text-2xl" />
            <Button size="icon" className="absolute -bottom-1 -right-1 rounded-full h-9 w-9" onClick={() => fileInput.current?.click()} disabled={busy || !ready} aria-label="Change photo">
              <Camera className="h-4 w-4" />
            </Button>
            <input ref={fileInput} type="file" accept="image/*" className="hidden" aria-label="Choose a profile photo" onChange={(e) => { handlePhoto(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-semibold break-words">{user?.name}</h2>
            <p className="text-sm sm:text-base text-muted-foreground break-words">{user?.email}</p>
            {profile.photo && (
              <button type="button" className="text-sm text-primary hover:underline mt-1" disabled={busy} onClick={() => run(() => saveProfile(uid!, { photo: "" }))}>Remove photo</button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className={CARD}>
        <CardHeader><CardTitle className="text-lg">Personal Information</CardTitle></CardHeader>
        <CardContent>{ready ? <PersonalInfo onChangeEmail={() => open("email")} /> : <Skeleton className="h-56" />}</CardContent>
      </Card>

      <Link to="/security" className="block">
        <Card className={`${CARD} hover:shadow-xl transition-shadow`}>
          <CardContent className="p-5 flex items-center gap-4">
            <span className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><Shield className="h-5 w-5" /></span>
            <div className="flex-1">
              <h2 className="font-semibold">Security and Privacy</h2>
              <p className="text-sm text-muted-foreground">Change your password, verify your email, download your data.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </CardContent>
        </Card>
      </Link>

      <Card className="bg-destructive/5 border-destructive/20">
        <CardHeader><CardTitle className="text-lg text-destructive">Danger Zone</CardTitle></CardHeader>
        <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-medium text-destructive">Delete Account</h3>
            <p className="text-sm text-muted-foreground">This is permanent and deletes all your data.</p>
          </div>
          <Button variant="destructive" onClick={() => open("delete")}><Trash2 className="h-4 w-4 mr-2" />Delete Account</Button>
        </CardContent>
      </Card>

      <Dialog open={dialog === "email"} onOpenChange={(isOpen) => !isOpen && setDialog(null)}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-lg">
          <DialogHeader>
            <DialogTitle>Change Email</DialogTitle>
            <DialogDescription>We'll send a link to the new address. Your email changes once you open it.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEmail} className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="new-email">New Email</Label><Input id="new-email" type="email" autoComplete="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="email-password">Current Password</Label><Input id="email-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait…" : "Send Link"}</Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={dialog === "delete"} onOpenChange={(isOpen) => !isOpen && !busy && setDialog(null)}>
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your account?</AlertDialogTitle>
            <AlertDialogDescription>Your payments, receipts, alerts, messages and profile are deleted for good. {user?.hasPassword ? "Enter your password to confirm." : "Google will ask you to confirm it's you."}</AlertDialogDescription>
          </AlertDialogHeader>
          <form onSubmit={handleDelete} className="space-y-4">
            {user?.hasPassword && <div className="space-y-1.5"><Label htmlFor="delete-password">Password</Label><Input id="delete-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>}
            <AlertDialogFooter>
              <AlertDialogCancel type="button" disabled={busy}>Cancel</AlertDialogCancel>
              <Button type="submit" variant="destructive" disabled={busy}>{busy ? "Deleting…" : "Delete Everything"}</Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </PageShell>
  );
};

export default ProfilePage;
