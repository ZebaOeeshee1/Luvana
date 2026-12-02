import { createServerFn } from "@tanstack/react-start";
import { recommendationInput } from "./recommendations";
import type { RecommendationInput, RecommendationResult } from "./recommendations";
export const recommendSoaps = createServerFn({ method: "POST" })
  .validator((input: RecommendationInput) => recommendationInput.parse(input))
  .handler(async ({ data }): Promise<RecommendationResult> => {
    const { findSoapMatches } = await import("./recommendations.server");
    return findSoapMatches(data);
  });
