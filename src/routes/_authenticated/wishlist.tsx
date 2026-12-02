import { createFileRoute } from "@tanstack/react-router";
import { AccountStatus } from "@/components/store/account-status";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/_authenticated/wishlist")({
  head: () => pageHead("Your wishlist", "Your Luvana wishlist page."),
  component: WishlistPage,
});

function WishlistPage() {
  return (
    <AccountStatus
      title="Your little favourites."
      description="Wishlist viewing is not available yet."
    />
  );
}
