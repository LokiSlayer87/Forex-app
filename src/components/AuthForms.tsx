import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import GoogleButton from "@/components/GoogleButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { errorMessage, isCancelled } from "@/lib/errors";
import { isFirebaseConfigured } from "@/lib/firebase";

const AuthForms = ({ type }: { type: "login" | "signup" }) => {
  const { login, loginWithGoogle, signup, resetPassword, isAuthenticated } = useAuth();
  const location = useLocation();
  const [mode, setMode] = useState<"form" | "reset" | "sent">("form");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAuthenticated) return <Navigate to={location.state?.from ?? "/home"} replace />;

  const isSignup = type === "signup";
  const resetting = mode !== "form";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (isSignup && !resetting) {
      if (!form.name.trim()) return setError("Enter your name.");
      if (form.password.length < 8) return setError("Choose a password with at least 8 characters.");
      if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    }
    setBusy(true);
    try {
      if (resetting) {
        await resetPassword(form.email);
        setMode("sent");
      } else if (isSignup) {
        await signup(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      if (!isCancelled(err)) setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const field = (name: keyof typeof form, label: string, inputType: string, autoComplete: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={inputType} autoComplete={autoComplete} required value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </div>
  );

  return (
    <main className="min-h-dvh bg-gradient-to-br from-secondary via-accent to-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm shadow-xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img src="/lovable-uploads/bada1cab-80b3-467b-a050-2be086484d45.png" alt="" className="h-8 w-8" />
            <span className="text-xl font-bold">ForEX</span>
          </div>
          <CardTitle className="text-2xl">{resetting ? "Reset Password" : isSignup ? "Create Account" : "Welcome Back"}</CardTitle>
          {mode === "reset" && <p className="text-sm text-muted-foreground">We'll email you a link to choose a new password.</p>}
        </CardHeader>
        <CardContent>
          {!isFirebaseConfigured && (
            <p className="mb-4 rounded-lg bg-orange-100 text-orange-800 text-sm p-3">
              Accounts aren't connected yet. Add your Firebase settings to <code>src/lib/firebaseConfig.ts</code> to turn on sign-in. The README has the steps.
            </p>
          )}

          {!resetting && (
            <>
              <GoogleButton onClick={handleGoogle} disabled={busy || !isFirebaseConfigured} />
              <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                or use your email
              </div>
            </>
          )}

          {mode === "sent" ? (
            <p className="rounded-lg bg-green-50 text-green-800 text-sm p-3 text-center" role="status">
              If there is an account for {form.email}, a reset link is on its way. Check your spam folder too.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && !resetting && field("name", "Full Name", "text", "name")}
              {field("email", "Email", "email", "email")}
              {!resetting && field("password", "Password", "password", isSignup ? "new-password" : "current-password")}
              {isSignup && !resetting && field("confirmPassword", "Confirm Password", "password", "new-password")}
              {error && <p className="text-destructive text-sm text-center" role="alert">{error}</p>}
              <Button type="submit" className="w-full" disabled={busy || !isFirebaseConfigured}>
                {busy ? "Please wait…" : resetting ? "Send Reset Link" : isSignup ? "Create Account" : "Sign In"}
              </Button>
            </form>
          )}

          <div className="mt-6 space-y-3 text-center text-sm text-muted-foreground">
            {resetting ? (
              <button type="button" className="py-1 text-primary hover:text-primary/80 font-medium" onClick={() => { setMode("form"); setError(""); }}>Back to sign in</button>
            ) : (
              <>
                {!isSignup && (
                  <p><button type="button" className="py-1 text-primary hover:text-primary/80 font-medium" onClick={() => { setMode("reset"); setError(""); }}>Forgot your password?</button></p>
                )}
                <p>
                  {isSignup ? "Already have an account? " : "Don't have an account? "}
                  <Link to={isSignup ? "/login" : "/signup"} state={location.state} className="text-primary hover:text-primary/80 font-medium">{isSignup ? "Sign in" : "Sign up"}</Link>
                </p>
                <p><Link to="/index" className="hover:text-foreground">← About ForEX</Link></p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default AuthForms;
