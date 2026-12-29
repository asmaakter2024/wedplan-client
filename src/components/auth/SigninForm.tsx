"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Heart, Mail } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import GoogleButton from "./GoogleButton";
import PasswordInput from "./PasswordInput";
import { authClient, signIn, signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

const SigninForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { refetch: refreshSession } = authClient.useSession();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
      rememberMe: formData.get("rememberMe") === "on",
    };

    setIsLoading(true);
    try {
      const { data, error } = await signIn.email(payload);
      if (error) return setError(error.message ?? "Invalid email or password.");
      if (!data?.user) return;

      // Blocked accounts are rejected before they reach any dashboard.
      // The API re-checks this on every request, but stopping here avoids a
      // confusing bounce from a protected route a moment later.
      if (data.user.isBlocked) {
        await signOut().catch(() => undefined);
        clearToken();
        setError(
          "This account has been blocked. Contact WedPlan support if you believe this is a mistake.",
        );
        return;
      }

      // Sign-in only sets the session cookie; Better Auth refreshes its
      // client-side session atom on a deferred timer, so navigating straight
      // away would land on the dashboard while the atom still says "signed
      // out" and the layout would bounce us back to /signin (the second-click
      // bug). Awaiting the refetch first — the same pattern SignupForm uses —
      // guarantees the guard sees a real session. `disableCookieCache` forces
      // a fresh read instead of a cached answer.
      await refreshSession({ query: { disableCookieCache: true } });

      // Anyone who never finished picking a role has to do that first.
      if (data.user.registrationRolePending) {
        router.push("/signup/complete");
        router.refresh();
        return;
      }

      // Return the visitor to the private page they originally asked for.
      // Only same-origin paths are accepted so `?next=` cannot become an
      // open redirect.
      const requested = new URLSearchParams(window.location.search).get("next");
      const safeNext =
        requested && requested.startsWith("/") && !requested.startsWith("//")
          ? requested
          : "/dashboard";

      toast.add({
        type: "success",
        title: `Hello ${data.user.name}, welcome back!`,
        description: "You have been signed in successfully.",
      });
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-3 text-center">
        <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[#8e263a] text-white shadow-sm">
          <Heart className="size-5 fill-current" />
        </span>
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#241518] sm:text-[1.7rem]">
            Welcome back
          </h1>
          <p className="text-sm text-[#777074]">
            Sign in to continue planning with WedPlan.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <FieldGroup>
          {error && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <InputGroup className="h-10">
              <InputGroupAddon>
                <Mail />
              </InputGroupAddon>
              <InputGroupInput
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                disabled={isLoading}
              />
            </InputGroup>
          </Field>

          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="password">Password</FieldLabel>
            </div>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              required
              disabled={isLoading}
            />
          </Field>

          <Field orientation="horizontal">
            <Checkbox
              id="rememberMe"
              name="rememberMe"
              defaultChecked
              disabled={isLoading}
              className="data-checked:border-[#15295e] data-checked:bg-[#15295e]"
            />
            <FieldLabel htmlFor="rememberMe" className="font-normal">
              Keep me signed in
            </FieldLabel>
          </Field>

          <Button
            type="submit"
            disabled={isLoading}
            className="h-10 w-full bg-[#1c0f12] text-sm text-white hover:bg-[#bd64bd]"
          >
            {isLoading ? (
              <>
                <Spinner />
                Signing in…
              </>
            ) : (
              <>
                Sign in
                <ArrowRight data-icon="inline-end" />
              </>
            )}
          </Button>

          {process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED === "true" && (
            <>
              <FieldSeparator>or</FieldSeparator>
              <GoogleButton disabled={isLoading} />
            </>
          )}
        </FieldGroup>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-[#15295e] underline-offset-4 hover:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  );
};

export default SigninForm;
