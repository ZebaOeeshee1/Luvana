import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { credentialsSchema, signInFn, signUpFn } from "@/lib/auth.functions";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Welcome to your Luvana",
      "Sign in to save your favourites, personalise your profile and send custom requests.",
    ),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();
  const router = useRouter();
  const queryClient = useQueryClient();

  async function submit(form: HTMLFormElement): Promise<void> {
    setNotice("");
    const values = new FormData(form);
    const parsed = credentialsSchema.safeParse({
      email: values.get("email"),
      password: values.get("password"),
    });
    if (!parsed.success) {
      setNotice("Use a valid email and a password of at least 8 characters.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        await signUpFn({ data: parsed.data });
      } else {
        await signInFn({ data: parsed.data });
      }
      await queryClient.invalidateQueries();
      await router.invalidate();
      await navigate({ to: "/account" });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">YOUR LITTLE CORNER OF LUVANA</span>
        <h1>{mode === "signup" ? "A little love starts here." : "Lovely to see you."}</h1>
        <p>Your favourites, your creations, your little Luvana.</p>
      </div>
      <div className="form-layout">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit(event.currentTarget);
          }}
        >
          <label>
            Email address
            <input name="email" type="email" required maxLength={255} autoComplete="email" />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength={8}
              maxLength={128}
              required
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />
          </label>
          {notice === "" ? null : (
            <p role="status" className="text-sm text-muted-foreground">
              {notice}
            </p>
          )}
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? "One little moment…" : mode === "signup" ? "Create my account" : "Sign in"}
          </Button>
          <Button
            type="button"
            variant="link"
            onClick={() => {
              setMode(mode === "signup" ? "signin" : "signup");
              setNotice("");
            }}
          >
            {mode === "signup"
              ? "Already have an account? Sign in"
              : "New to Luvana? Create an account"}
          </Button>
        </form>
      </div>
    </>
  );
}
