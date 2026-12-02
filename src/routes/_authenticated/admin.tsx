import { createFileRoute } from "@tanstack/react-router";
import { AccountStatus } from "@/components/store/account-status";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => pageHead("Owner studio unavailable", "Luvana owner management is not available yet."),
  component: StudioPage,
});

function StudioPage() {
  return (
    <AccountStatus
      title="Owner studio."
      description="Owner management is not available yet. No private store records are displayed here."
    />
  );
}
