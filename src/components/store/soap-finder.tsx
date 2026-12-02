import { useState } from "react";
import type { ReactElement, SubmitEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, ArrowUpRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recommendSoaps } from "@/lib/recommendations.functions";
import type { RecommendationResult } from "@/lib/recommendations";

export function SoapFinder(): ReactElement {
  const recommend = useServerFn(recommendSoaps);
  const [occasion, setOccasion] = useState("");
  const [fragrance, setFragrance] = useState("");
  const [budget, setBudget] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState("");
  async function submit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (busy) {
      return;
    }
    setBusy(true);
    setError("");
    setResult(null);
    try {
      setResult(await recommend({ data: { occasion, fragrance, budget: Number(budget) } }));
    } catch {
      setError(
        "We couldn’t find your matches right now. Your details are still here; please try again later or ask Luvana for a custom quote.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="soap-finder" aria-labelledby="soap-finder-title">
      <div className="finder-heading">
        <div>
          <span className="eyebrow flex items-center gap-2">
            <Sparkles className="size-3.5" /> A LITTLE HELP CHOOSING
          </span>
          <h2 id="soap-finder-title">Find your Luvana match.</h2>
        </div>
        <span className="text-xs text-muted-foreground">A thoughtful soap. A personal gift.</span>
      </div>
      <form
        className="finder-form"
        onSubmit={(event) => {
          void submit(event);
        }}
      >
        <label>
          Occasion
          <input
            required
            maxLength={300}
            placeholder="A birthday gift for my sister"
            value={occasion}
            disabled={busy}
            onChange={(event) => {
              setOccasion(event.target.value);
            }}
          />
        </label>
        <label>
          Preferred fragrance
          <input
            required
            maxLength={120}
            placeholder="Lavender, floral, or no preference"
            value={fragrance}
            disabled={busy}
            onChange={(event) => {
              setFragrance(event.target.value);
            }}
          />
        </label>
        <label>
          Budget (৳)
          <input
            type="number"
            required
            min="1"
            max="10000000"
            step="1"
            placeholder="1000"
            value={budget}
            disabled={busy}
            onChange={(event) => {
              setBudget(event.target.value);
            }}
          />
        </label>
        <Button type="submit" disabled={busy} className="h-11">
          {busy ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {busy ? "Finding matches…" : "Find my matches"}
        </Button>
      </form>
      <div aria-live="polite" aria-busy={busy}>
        {busy ? (
          <p className="mt-4 text-xs text-muted-foreground" role="status">
            Considering your occasion, scent and budget…
          </p>
        ) : null}
        {error === "" ? null : (
          <p className="mt-4 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        {result === null ? null : (
          <div className="finder-results">
            <h3 className="text-2xl mb-4">
              {result.ai ? "Chosen for your occasion" : "From the Luvana catalog"}
            </h3>
            <div className="finder-matches">
              {result.matches.map(({ product, reason }) => (
                <article key={product.id} className="finder-match">
                  <Link to="/product/$slug" params={{ slug: product.slug }}>
                    <img src={product.image_url} alt={product.name} loading="lazy" />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      className="font-display text-xl leading-tight"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs mt-2">
                      ৳{product.price?.toLocaleString("en-BD")} ·{" "}
                      {product.fragrance === "" ? "Fragrance to confirm" : product.fragrance}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{reason}</p>
                    <Button variant="link" asChild className="px-0 h-8 text-xs">
                      <Link to="/product/$slug" params={{ slug: product.slug }}>
                        View soap <ArrowUpRight className="size-3" />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
            <div className="finder-gift">
              <div>
                <h3 className="text-xl">A personal gift idea</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {result.giftIdea}
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/custom-orders">
                  Ask for a gift quote <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{result.notice}</p>
          </div>
        )}
      </div>
    </section>
  );
}
