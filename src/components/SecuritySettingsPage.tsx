import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { format } from "date-fns";
import { CheckCircle2, Download, FileText, KeyRound, LogOut, MailWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PageShell from "@/components/layout/PageShell";
import { useAuth } from "@/hooks/useAuth";
import { todayISO } from "@/lib/dates";
import { errorMessage } from "@/lib/errors";
import { downloadFile } from "@/lib/files";
import { auth } from "@/lib/firebase";
import { exportUserData } from "@/lib/userStore";

const CARD = "bg-card/80 backdrop-blur-sm shadow-lg border-0";
const EMPTY = { current: "", next: "", confirm: "" };

const SecuritySettingsPage = () => {
  const { user, changePassword, resendVerification, logout } = useAuth();
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState(EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const run = async (name: string, action: () => Promise<void>, onError = (message: string) => { toast.error(message); }) => {
    setBusy(name);
    try {
      await action();
    } catch (e) {
      onError(errorMessage(e));
    } finally {
      setBusy("");
    }
  };

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (passwords.next.length < 8) return setError("Choose a password with at least 8 characters.");
    if (passwords.next !== passwords.confirm) return setError("The new passwords do not match.");
    run("password", async () => {
      await changePassword(passwords.current, passwords.next);
      setPasswords(EMPTY);
      toast.success("Password changed");
    }, setError);
  };

  const handleVerify = () => run("verify", async () => {
    await resendVerification();
    toast.success("Email sent", { description: `Open the link we sent to ${user?.email}.` });
  });

  const handleExport = () => run("export", async () => {
    const data = await exportUserData(auth.currentUser!);
    downloadFile(JSON.stringify(data, null, 2), `forex-data-${todayISO()}.json`, "application/json");
  });

  const passwordField = (key: keyof typeof EMPTY, label: string, autoComplete: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={key}>{label}</Label>
      <Input id={key} type="password" autoComplete={autoComplete} required value={passwords[key]} onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })} />
    </div>
  );

  return (
    <PageShell narrow title="Security and Privacy" description="Keep your account safe and stay in control of your data.">
      <Card className={CARD}>
        <CardHeader><CardTitle className="text-lg">Your Sign-in</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            {user?.emailVerified ? <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" /> : <MailWarning className="h-5 w-5 text-orange-600 shrink-0" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium break-words">{user?.email}</p>
              <p className="text-sm text-muted-foreground">{user?.emailVerified ? "Verified" : "Not verified yet. Verify it so you can always recover your account."}</p>
            </div>
            {!user?.emailVerified && <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={handleVerify} disabled={busy === "verify"}>Send Verification Email</Button>}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-border">
            <p className="text-sm text-muted-foreground">
              {user?.lastSignIn && <>Last signed in {format(new Date(user.lastSignIn), "MMM d, yyyy 'at' HH:mm")}</>}
              {user?.createdAt && <><br />Account created {format(new Date(user.createdAt), "MMM d, yyyy")}</>}
            </p>
            <Button variant="outline" size="sm" onClick={async () => { await logout(); navigate("/index"); }}><LogOut className="h-4 w-4 mr-2" />Log Out</Button>
          </div>
        </CardContent>
      </Card>

      <Card className={CARD}>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><KeyRound className="h-5 w-5 text-primary" />{user?.hasPassword ? "Change Password" : "Password"}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {user?.hasPassword
              ? "Changing it also signs out your other devices."
              : "You sign in with Google, so you have no ForEX password. You can change your Google password in your Google account."}
          </p>
        </CardHeader>
        {user?.hasPassword && <CardContent>
          <form onSubmit={handlePassword} className="space-y-4">
            {passwordField("current", "Current Password", "current-password")}
            <div className="grid sm:grid-cols-2 gap-4">
              {passwordField("next", "New Password", "new-password")}
              {passwordField("confirm", "Confirm New Password", "new-password")}
            </div>
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <Button type="submit" disabled={busy === "password"}>{busy === "password" ? "Saving…" : "Change Password"}</Button>
          </form>
        </CardContent>}
      </Card>

      <Card className={CARD}>
        <CardHeader><CardTitle className="text-lg">Your Data</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">Get a copy of everything ForEX stores about you, including receipts.</p>
            <Button variant="outline" onClick={handleExport} disabled={busy === "export"} className="shrink-0"><Download className="h-4 w-4 mr-2" />{busy === "export" ? "Preparing…" : "Download My Data"}</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-border">
            <p className="text-sm text-muted-foreground">See what is stored, where, and who can read it.</p>
            <Button variant="outline" asChild className="shrink-0"><Link to="/privacy"><FileText className="h-4 w-4 mr-2" />Privacy</Link></Button>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
};

export default SecuritySettingsPage;
