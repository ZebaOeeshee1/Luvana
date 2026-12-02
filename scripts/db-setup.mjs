// Creates the Luvana tables and starting data in the database at DATABASE_URL.
//   npm run db:setup              -> set up an empty database (safe to re-run: skips if already set up)
//   npm run db:setup -- --reset   -> DROP everything and start fresh (deletes all data!)
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Put it in .env or run: DATABASE_URL=... npm run db:setup");
  process.exit(1);
}
const reset = process.argv.includes("--reset");
const sql = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
const host = new URL(url).host;

try {
  if (reset) {
    console.log(`Resetting database on ${host} ...`);
    await sql.unsafe("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  }
  const [{ exists }] = await sql`select to_regclass('public.products') is not null as exists`;
  if (exists) {
    console.log(`Database on ${host} is already set up. Nothing to do (use --reset to start over).`);
  } else {
    const dir = join(import.meta.dirname, "..", "db", "init");
    for (const file of readdirSync(dir).filter((name) => name.endsWith(".sql")).sort()) {
      process.stdout.write(`Running ${file} ... `);
      await sql.unsafe(readFileSync(join(dir, file), "utf8"));
      console.log("done");
    }
    const [{ count }] = await sql`select count(*)::int as count from products`;
    console.log(`Database on ${host} is ready with ${count} products.`);
  }
} catch (error) {
  console.error(`\nDatabase setup failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await sql.end();
}
