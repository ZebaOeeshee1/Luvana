import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, Leaf, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeOptions } from "@/lib/store-query";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/product/$slug")({
  loader: async ({ context, params }) => {
    const store = await context.queryClient.query({ ...storeOptions, staleTime: "static" });
    return { product: store.products.find((item) => item.slug === params.slug) };
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.product?.name ?? "Creation unavailable",
      loaderData?.product?.description ?? "Explore the handmade Luvana collection.",
      loaderData?.product?.image_url,
    ),
  component: ProductPage,
});
function ProductPage() {
  const { slug } = Route.useParams();
  const { data: store } = useSuspenseQuery(storeOptions);
  const product = store.products.find((item) => item.slug === slug);
  if (product === undefined) {
    return (
      <div className="empty-state">
        <h2>This creation is not available.</h2>
        <Button asChild>
          <Link to="/shop">Explore the collection</Link>
        </Button>
      </div>
    );
  }
  return (
    <section className="section-wrap">
      <div className="mb-8 text-xs text-muted-foreground">
        <Link to="/shop">Our collection</Link> / {product.name}
      </div>
      <div className="detail-layout">
        <img src={product.image_url} alt={product.name} />
        <div className="py-3">
          <span className="eyebrow">HANDMADE WITH LOVE · BANGLADESH</span>
          <h1>{product.name}</h1>
          <div className="text-xl my-6">
            {product.price === null
              ? "Collection preview"
              : `৳${product.price.toLocaleString("en-BD")}`}
          </div>
          <p>{product.description}</p>
          <div className="my-5 border-y py-4 grid gap-3 text-xs">
            <span className="flex items-center gap-3">
              <Leaf className="size-4" />
              Lovingly handmade
            </span>
            <span className="flex items-center gap-3">
              <Gift className="size-4" />
              Personal touches, thoughtful gifts
            </span>
          </div>
          <p className="text-sm mb-5">
            {product.stock === 0
              ? "Not currently available to order. Ask us about availability or a custom creation."
              : `${product.stock} available. Online checkout is not open yet.`}
          </p>
          <Button asChild size="lg">
            <Link to="/custom-orders">
              Ask about this creation <ArrowUpRight />
            </Link>
          </Button>
          {product.fragrance === "" ? null : (
            <div className="mt-8">
              <h3 className="text-2xl">Fragrance</h3>
              <p>{product.fragrance}</p>
            </div>
          )}
          {product.ingredients === "" ? null : (
            <div className="mt-7">
              <h3 className="text-2xl">Ingredients</h3>
              <p>{product.ingredients}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
