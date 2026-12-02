import { sql } from "./db.server";
import type { Product } from "./types";

export async function readPublicStore(): Promise<{
  products: Array<Product>;
  content: Record<string, string>;
}> {
  const [products, content] = await Promise.all([
    sql<Array<Product>>`
      select id, slug, name, category, description, image_url, price, stock, fragrance,
             ingredients, featured, status, created_at::text as created_at
      from products
      where status in ('active', 'preview')
      order by created_at`,
    sql<Array<{ key: string; value: string }>>`select key, value from site_content`,
  ]);
  return {
    products: [...products],
    content: Object.fromEntries(content.map((item) => [item.key, item.value])),
  };
}
