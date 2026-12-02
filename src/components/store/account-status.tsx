import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { signOutFn } from "@/lib/auth.functions";

export function AccountStatus({
  title,
  description,
}: Readonly<{ title: string; description: string }>): ReactElement {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  async function signOut(): Promise<void> {
    setBusy(true);
    try {
      await queryClient.cancelQueries();
      queryClient.clear();
      await signOutFn();
      await navigate({ to: "/auth", replace: true });
    } catch {
      setNotice("Could not sign out. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="page-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <section className="form-layout">
        <Button asChild>
          <Link to="/shop">Explore the collection</Link>
        </Button>
        <Button
          variant="outline"
          disabled={busy}
          onClick={() => {
            void signOut();
          }}
        >
          {busy ? "Signing out…" : "Sign out"}
        </Button>
        {notice === "" ? null : <p role="status">{notice}</p>}
      </section>
    </>
  );
}
