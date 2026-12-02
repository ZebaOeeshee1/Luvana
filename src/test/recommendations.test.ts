import { describe, expect, it } from "vitest";
import { withinBudget, cosineSimilarity, recommendationInput } from "@/lib/recommendations";
import type { RecommendationProduct } from "@/lib/recommendations";
const lavender: RecommendationProduct = {
  id: "lavender",
  name: "Luvana Lavender Milk Bar",
  slug: "lavender-milk-bar",
  category: "soaps",
  description: "Goat milk and lavender essential oil",
  fragrance: "Lavender",
  ingredients: "Goat milk",
  price: 499,
  stock: 0,
  image_url: "",
  featured: true,
  status: "preview",
  created_at: "",
};
describe("Shopper recommendations", () => {
  it("includes the ৳499 Lavender Milk Bar at an exact ৳499 budget", () => {
    expect(withinBudget([lavender], 499).map((product) => product.slug)).toEqual([
      "lavender-milk-bar",
    ]);
  });
  it("does not recommend the ৳499 bar within a ৳498 budget", () => {
    expect(withinBudget([lavender], 498)).toEqual([]);
  });
  it("does not represent unpriced gift previews as within budget", () => {
    expect(withinBudget([{ ...lavender, category: "gifts", price: null }], 1000)).toEqual([]);
  });
  it("includes priced gift options within the shopper's budget", () => {
    expect(withinBudget([{ ...lavender, category: "gifts" }], 1000)).toHaveLength(1);
  });
  it("never recommends hidden catalog items", () => {
    expect(
      withinBudget(
        [
          { ...lavender, status: "draft" },
          { ...lavender, status: "archived" },
        ],
        1000,
      ),
    ).toEqual([]);
  });
  it("requires an occasion, fragrance and positive budget", () => {
    expect(
      recommendationInput.safeParse({ occasion: "", fragrance: "Lavender", budget: 499 }).success,
    ).toBe(false);
    expect(
      recommendationInput.safeParse({ occasion: "Birthday", fragrance: "", budget: 499 }).success,
    ).toBe(false);
    expect(
      recommendationInput.safeParse({ occasion: "Birthday", fragrance: "Lavender", budget: 0 })
        .success,
    ).toBe(false);
  });
  it("compares embedding meaning rather than keywords", () => {
    expect(cosineSimilarity([1, 0], [1, 0])).toBe(1);
    expect(cosineSimilarity([1, 0], [0, 1])).toBe(0);
  });
});
