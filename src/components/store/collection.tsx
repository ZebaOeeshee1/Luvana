import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeOptions } from "@/lib/store-query";
import { SoapFinder } from "./soap-finder";
import { ProductCard } from "./product-card";
export function Collection({
  category,
  title,
  description,
}: Readonly<{ category?: string; title: string; description: string }>): ReactElement {
  const { data: store } = useSuspenseQuery(storeOptions);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const products = store.products
    .filter(
      (product) =>
        (category === undefined || product.category === category) &&
        `${product.name} ${product.description} ${product.fragrance} ${product.ingredients}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    )
    .toSorted((a, b) =>
      sort === "low"
        ? (a.price ?? Infinity) - (b.price ?? Infinity)
        : sort === "high"
          ? (b.price ?? -1) - (a.price ?? -1)
          : sort === "name"
            ? a.name.localeCompare(b.name)
            : Number(b.featured) - Number(a.featured),
    );
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">A LITTLE HANDMADE HAPPINESS</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <section className="section-wrap">
        {category === "candles" ? null : <SoapFinder />}
        <div className="toolbar">
          <input
            aria-label="Search products"
            placeholder="Find a little something you love…"
            value={search}
            maxLength={100}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
          />
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">{products.length} creations</span>
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
              }}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>
        </div>
        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>{search === "" ? "Something lovely is on its way." : "No creations found."}</h2>
            <p>
              {search === ""
                ? "This collection is still being prepared. For a personal gift or a special request, we would love to hear from you."
                : "Try another name or explore our handmade soaps."}
            </p>
            <Button asChild variant="outline">
              <Link to="/custom-orders">
                Talk to Luvana <ArrowUpRight />
              </Link>
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
