import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { sessionOptions } from "@/lib/store-query";
import { addToWishlist } from "@/lib/store.functions";
import type { Product } from "@/lib/types";
export type { Product };
export function ProductCard({ product }: Readonly<{ product: Product }>): ReactElement {
  const { data: user } = useQuery(sessionOptions);
  const queryClient = useQueryClient();
  async function favourite(): Promise<void> {
    if (user === null || user === undefined) {
      toast("Sign in to save your favourites");
      return;
    }
    try {
      await addToWishlist({ data: { productId: product.id } });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save to your wishlist");
      return;
    }
    toast.success("Saved to your wishlist");
    await queryClient.invalidateQueries({ queryKey: ["wishlist"] });
  }
  return (
    <article className="product-card reveal">
      <div className="product-image-wrap">
        <Link to="/product/$slug" params={{ slug: product.slug }} tabIndex={-1}>
          <img
            className="product-image"
            src={product.image_url}
            alt={product.name}
            loading="lazy"
          />
          <span className="product-view" aria-hidden="true">
            View details <ArrowUpRight className="size-3.5" />
          </span>
        </Link>
        {product.status === "active" ? null : <span className="product-badge">Preview</span>}
        <Button
          variant="ghost"
          size="icon"
          className="product-favourite"
          aria-label={`Save ${product.name}`}
          onClick={() => {
            void favourite();
          }}
        >
          <Heart className="size-4" />
        </Button>
      </div>
      <div className="product-meta">
        <div className="product-category">Handmade {product.category}</div>
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <span className="product-price">
          {product.price === null
            ? "Collection preview"
            : `৳${product.price.toLocaleString("en-BD")}`}
        </span>
      </div>
    </article>
  );
}
