const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "That email or password is incorrect.",
  "auth/wrong-password": "That password is incorrect.",
  "auth/user-not-found": "That email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/email-already-in-use": "There is already an account with this email. Try signing in.",
  "auth/weak-password": "Choose a stronger password with at least 8 characters.",
  "auth/password-does-not-meet-requirements": "Choose a stronger password with at least 8 characters.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "Can't connect. Check your internet connection and try again.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/operation-not-allowed": "Email sign-in isn't turned on in Firebase yet.",
  "permission-denied": "You don't have permission to do that. Try signing in again.",
  "unavailable": "Can't reach the server. Check your connection and try again.",
  "resource-exhausted": "The daily limit of the free database has been reached. Try again tomorrow.",
};

export function errorMessage(error: unknown): string {
  const code = (error as { code?: string })?.code;
  if (code) return MESSAGES[code] ?? "Something went wrong. Please try again.";
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
