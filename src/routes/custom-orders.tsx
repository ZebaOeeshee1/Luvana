import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sessionOptions } from "@/lib/store-query";
import { pageHead } from "@/lib/metadata";
import { createCustomRequest } from "@/lib/store.functions";
import { requestSchema } from "@/lib/store-schema";
const searchSchema = z.object({ brief: z.string().max(500).optional() });
export const Route = createFileRoute("/custom-orders")({
  validateSearch: (input: z.input<typeof searchSchema>) => searchSchema.parse(input),
  head: () =>
    pageHead("Custom orders", "Personalised Luvana soaps, gifts and event favours, made your way."),
  component: Page,
});
function Page() {
  const { data: user } = useQuery(sessionOptions);
  const { brief } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(form: HTMLFormElement): Promise<void> {
    const values = new FormData(form);
    const parsed = requestSchema.safeParse({
      occasion: values.get("occasion"),
      message: values.get("message"),
      quantity: Number(values.get("quantity")),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check your request");
      return;
    }
    setBusy(true);
    try {
      await createCustomRequest({ data: parsed.data });
      setSent(true);
    } catch {
      toast.error("Your request could not be saved. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">A PERSONAL TOUCH</span>
        <h1>Something special, made for you.</h1>
        <p>Gifts, favours and little creations with a story of their own.</p>
      </div>
      <section className="form-layout">
        {sent ? (
          <div className="empty-state">
            <h2>Your ideas are with us.</h2>
            <p>
              View your saved request in your account. Luvana will review the details before
              confirming price and timing.
            </p>
            <Button asChild>
              <Link to="/account">View my requests</Link>
            </Button>
          </div>
        ) : user === null || user === undefined ? (
          <div className="empty-state">
            <h2>Let’s make it personal.</h2>
            <p>Sign in to send and track your custom request.</p>
            <Button asChild>
              <Link to="/auth">Sign in to send a request</Link>
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void submit(event.currentTarget);
            }}
          >
            <label>
              Occasion
              <input
                name="occasion"
                required
                maxLength={100}
                placeholder="A birthday, a wedding, just because…"
              />
            </label>
            <label>
              Quantity
              <input name="quantity" type="number" min={1} max={1000} defaultValue={1} required />
            </label>
            <label>
              Your ideas
              <textarea
                name="message"
                required
                maxLength={2000}
                defaultValue={brief ?? ""}
                placeholder="Tell us about your colours, scents, packaging and personal touches."
              />
            </label>
            <p className="text-xs text-muted-foreground">
              This is a request, not a paid order. Options and pricing are confirmed by Luvana.
            </p>
            <Button type="submit" disabled={busy}>
              {busy ? "Sending…" : "Send my request"}
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
