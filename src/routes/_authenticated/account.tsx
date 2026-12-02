import { createFileRoute } from "@tanstack/react-router";
import { AccountStatus } from "@/components/store/account-status";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => pageHead("Your account", "Your signed-in Luvana account."),
  component: AccountPage,
});

function AccountPage() {
  const { user } = Route.useRouteContext();
  return (
    <AccountStatus
      title="Your little Luvana."
      description={`Signed in as ${user.email}. Profile editing and request tracking are not available yet.`}
    />
  );
}
