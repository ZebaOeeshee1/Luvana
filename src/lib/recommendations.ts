import { z } from "zod";
import type { Product } from "@/lib/types";
export type RecommendationProduct = Product;
export const recommendationInput = z.object({
  occasion: z.string().trim().min(1).max(300),
  fragrance: z.string().trim().min(1).max(120),
  budget: z.number().positive().max(10_000_000),
});
export type RecommendationInput = z.infer<typeof recommendationInput>;
export interface SoapMatch {
  product: RecommendationProduct;
  reason: string;
}
export interface RecommendationResult {
  matches: Array<SoapMatch>;
  giftIdea: string;
  notice: string;
  ai: boolean;
}
export function withinBudget(
  products: ReadonlyArray<RecommendationProduct>,
  budget: number,
): Array<RecommendationProduct> {
  return products.filter(
    (product) =>
      (product.category === "soaps" || product.category === "gifts") &&
      (product.status === "active" || product.status === "preview") &&
      product.price !== null &&
      product.price <= budget,
  );
}
export function cosineSimilarity(
  left: ReadonlyArray<number>,
  right: ReadonlyArray<number>,
): number {
  if (left.length !== right.length || left.length === 0) {
    return 0;
  }
  let dot = 0;
  let a = 0;
  let b = 0;
  for (const [index, value] of left.entries()) {
    const other = right[index] ?? 0;
    dot += value * other;
    a += value * value;
    b += other * other;
  }
  return a === 0 || b === 0 ? 0 : dot / Math.sqrt(a * b);
}
