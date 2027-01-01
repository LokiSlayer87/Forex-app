import { useAuth } from "./useAuth";

/**
 * Link props for a page that needs an account. Guests sign in first and then land on the page they chose;
 * linking to it directly would send them back to the index page.
 */
export function useAppLink() {
  const { isAuthenticated } = useAuth();
  return (path: string) => (isAuthenticated ? { to: path } : { to: "/login", state: { from: path } });
}
