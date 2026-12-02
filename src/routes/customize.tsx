import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/metadata";
import roses from "@/assets/rose-soaps.asset.json";
export const Route = createFileRoute("/customize")({
  head: () =>
    pageHead(
      "Make your own soap",
      "Create a personal soap request with your colours, fragrance and little details.",
    ),
  component: Page,
});
function Page() {
  const [colour, setColour] = useState("");
  const [scent, setScent] = useState("");
  const [message, setMessage] = useState("");
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">YOUR SOAP. YOUR STYLE.</span>
        <h1>Create a soap that’s yours.</h1>
        <p>Your colours, your scent and the little details that make it personal.</p>
      </div>
      <section className="section-wrap detail-layout">
        <img src={roses.url} alt="Colourful handmade rose soaps" />
        <div>
          <h2 className="text-3xl mb-3">A little inspiration from you.</h2>
          <p className="mb-6">
            Share your wishes. The studio will confirm available options, pricing and timing.
          </p>
          <div className="grid gap-5">
            <label>
              Your colour ideas
              <input
                maxLength={100}
                value={colour}
                onChange={(event) => {
                  setColour(event.target.value);
                }}
                placeholder="Lavender, baby blue, a mix of pastels…"
              />
            </label>
            <label>
              Your fragrance preference
              <input
                maxLength={100}
                value={scent}
                onChange={(event) => {
                  setScent(event.target.value);
                }}
                placeholder="Tell us what you love"
              />
            </label>
            <label>
              A label or little message
              <textarea
                value={message}
                maxLength={200}
                onChange={(event) => {
                  setMessage(event.target.value);
                }}
                placeholder="Something from the heart…"
              />
            </label>
            <div className="border-y py-5">
              <span className="eyebrow mb-3">YOUR REQUEST SUMMARY</span>
              <p>
                Colour: {colour === "" ? "To be decided" : colour}
                <br />
                Fragrance: {scent === "" ? "To be decided" : scent}
                <br />
                Message: {message === "" ? "No message yet" : message}
              </p>
            </div>
            <Button asChild size="lg">
              <Link
                to="/custom-orders"
                search={{ brief: `Colour: ${colour}; Fragrance: ${scent}; Label: ${message}` }}
              >
                Send your ideas <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
