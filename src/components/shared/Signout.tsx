"use client";

import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { clearToken } from "@/lib/api";

type SignoutProps = {
  /** Text of the button (defaults to "Sign out"). */
  label?: string;
  /** Extra classes for the button element. */
  className?: string;
  /** Called after the sign-out request settles (e.g. close a mobile menu). */
  onDone?: () => void;
};

/**
 * Signs the user out of Better Auth, drops the cached API JWT so no request
 * can reuse a stale token, and returns to the sign-in page.
 *
 * The `finally` blocks guarantee the local state is cleared even when the
 * network call fails — otherwise the navbar would keep showing a user who can
 * no longer call any protected API.
 */
const SignoutCompo = ({ label = "Sign out", className, onDone }: SignoutProps) => {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch {
      // Session may already be gone — the local cleanup below still matters.
    } finally {
      clearToken();
      router.push("/signin");
      router.refresh();
      onDone?.();
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        void handleSignOut();
      }}
    >
      {label}
    </button>
  );
};

export default SignoutCompo;
