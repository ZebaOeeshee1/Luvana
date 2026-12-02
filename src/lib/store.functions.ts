import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAuth } from "./auth.functions";
import { productSchema, profileSchema, requestSchema, contentSchema } from "./store-schema";

export const getStore = createServerFn({ method: "GET" }).handler(async () => {
  const { readPublicStore } = await import("./store-public.server");
  return readPublicStore();
});

function requireAdmin(user: { isAdmin: boolean }): void {
  if (!user.isAdmin) {
    throw new Error("Owner access required");
  }
}

export const saveProduct = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: ProductData) => productSchema.parse(input))
  .handler(async ({ data, context }) => {
    requireAdmin(context.user);
    const { sql } = await import("./db.server");
    const { id, ...values } = data;
    if (id === undefined) {
      await sql`insert into products ${sql(values)}`;
    } else {
      await sql`update products set ${sql(values)} where id = ${id}`;
    }
    return { saved: true };
  });
type ProductData = z.input<typeof productSchema>;

export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: z.input<typeof contentSchema>) => contentSchema.parse(input))
  .handler(async ({ data, context }) => {
    requireAdmin(context.user);
    const { sql } = await import("./db.server");
    await sql`insert into site_content (key, value) values (${data.key}, ${data.value})
              on conflict (key) do update set value = excluded.value`;
    return { saved: true };
  });

export const saveProfile = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: z.input<typeof profileSchema>) => profileSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { sql } = await import("./db.server");
    await sql`update profiles set ${sql(data)} where id = ${context.user.id}`;
    return { saved: true };
  });

export const createCustomRequest = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: z.input<typeof requestSchema>) => requestSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { sql } = await import("./db.server");
    await sql`insert into custom_requests ${sql({ ...data, user_id: context.user.id })}`;
    return { saved: true };
  });

export const addToWishlist = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: { productId: string }) => z.object({ productId: z.uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { sql } = await import("./db.server");
    await sql`insert into wishlists (user_id, product_id) values (${context.user.id}, ${data.productId})
              on conflict (user_id, product_id) do nothing`;
    return { saved: true };
  });
