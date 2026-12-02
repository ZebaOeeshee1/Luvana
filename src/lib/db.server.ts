// Server-only PostgreSQL connection. Import only from *.server.ts files or inside
// server function handlers (via dynamic import), never from code that ships to the browser.
import postgres from "postgres";

const isServerless = process.env["VERCEL"] === "1";

function connect(): postgres.Sql {
  const url = process.env["DATABASE_URL"];
  if (url === undefined || url === "") {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env locally, or to the project's Environment Variables on Vercel.",
    );
  }
  return postgres(url, {
    // Each serverless instance handles one request at a time, so keep its pool tiny and let
    // idle connections close quickly; locally a normal pool is fine.
    max: isServerless ? 1 : 10,
    idle_timeout: isServerless ? 20 : 0,
    connect_timeout: 15,
    // Required for transaction-mode poolers (Neon "-pooler" hosts, Supabase port 6543, PgBouncer).
    prepare: false,
    // numeric (prices) comes back as a JS number instead of a string
    types: {
      numeric: {
        to: 1700,
        from: [1700],
        serialize: String,
        parse: Number,
      },
    },
  });
}

declare global {
  // Reuse one pool per server instance (and across dev-server hot reloads).
  // eslint-disable-next-line no-var -- global declarations must use var
  var luvanaSql: postgres.Sql | undefined;
}
export const sql: postgres.Sql = globalThis.luvanaSql ?? connect();
globalThis.luvanaSql = sql;
