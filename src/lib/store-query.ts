import { queryOptions } from "@tanstack/react-query";
import { getStore } from "./store.functions";
import { getCurrentUser } from "./auth.functions";
export const storeOptions = queryOptions({
  queryKey: ["store"],
  queryFn: () => getStore(),
  staleTime: 30_000,
});
export const sessionOptions = queryOptions({
  queryKey: ["session"],
  queryFn: () => getCurrentUser(),
  staleTime: 60_000,
});
