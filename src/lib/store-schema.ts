import { z } from "zod";
export const productSchema = z
  .object({
    id: z.uuid().optional(),
    name: z.string().trim().min(1).max(120),
    slug: z
      .string()
      .trim()
      .min(1)
      .max(120)
      .regex(/^[a-z0-9-]+$/u),
    category: z.enum(["soaps", "candles", "gifts"]),
    description: z.string().trim().max(5000),
    image_url: z
      .string()
      .max(2000)
      .refine(
        (value) =>
          value.startsWith("/images/") || value.startsWith("https://") || value === "",
        "Use a valid image URL",
      ),
    price: z.number().min(0).max(10_000_000).nullable(),
    stock: z.number().int().min(0).max(1_000_000),
    fragrance: z.string().trim().max(100),
    ingredients: z.string().trim().max(2000),
    featured: z.boolean(),
    status: z.enum(["preview", "active", "draft", "archived"]),
  })
  .refine((value) => value.status !== "active" || value.price !== null, {
    message: "Set a price before publishing a product",
    path: ["price"],
  });
export const profileSchema = z.object({
  display_name: z.string().trim().max(100),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine(
      (value) => value === "" || /^(?:\+?88)?01[3-9]\d{8}$/u.test(value),
      "Enter a Bangladesh mobile number",
    ),
  preferences: z.string().trim().max(1000),
});
export const requestSchema = z.object({
  occasion: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(2000),
  quantity: z.number().int().min(1).max(1000),
});
export const contentSchema = z.object({
  key: z.enum(["announcement", "hero_title", "hero_subtitle", "story", "contact_email"]),
  value: z.string().trim().max(10_000),
});
export type ProductInput = z.infer<typeof productSchema>;
