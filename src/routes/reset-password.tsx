import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Reset your password", "Get help resetting your Luvana password."),
  component: Page,
});

function Page() {
  return (
    <>
      <div className="page-heading">
        <h1>Forgot your password?</h1>
      </div>
      <div className="form-layout">
        <p>Password reset emails are not set up yet. Please contact Luvana and we will help you back in.</p>
        <Button asChild variant="link">
          <Link to="/auth">Back to sign in</Link>
        </Button>
      </div>
    </>
  );
}
