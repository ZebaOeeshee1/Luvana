import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().trim().max(255).pipe(z.email()),
  password: z.string().min(8).max(128),
});

export const getCurrentUser = createServerFn({ method: "GET" }).handler(async () => {
  const { currentUser } = await import("./auth.server");
  return currentUser();
});

export const signUpFn = createServerFn({ method: "POST" })
  .validator((input: z.input<typeof credentialsSchema>) => credentialsSchema.parse(input))
  .handler(async ({ data }) => {
    const { signUp } = await import("./auth.server");
    await signUp(data.email, data.password);
    return { ok: true };
  });

export const signInFn = createServerFn({ method: "POST" })
  .validator((input: z.input<typeof credentialsSchema>) => credentialsSchema.parse(input))
  .handler(async ({ data }) => {
    const { signIn } = await import("./auth.server");
    await signIn(data.email, data.password);
    return { ok: true };
  });

export const signOutFn = createServerFn({ method: "POST" }).handler(async () => {
  const { signOut } = await import("./auth.server");
  await signOut();
  return { ok: true };
});

// Server functions that need a signed-in user use this middleware.
export const requireAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const { currentUser } = await import("./auth.server");
  const user = await currentUser();
  if (user === null) {
    throw new Error("Please sign in first.");
  }
  return next({ context: { user } });
});
