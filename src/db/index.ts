import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let dbInstance: NeonHttpDatabase<typeof schema> | undefined;

<<<<<<< HEAD
function resolveDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ??
    process.env.haabeetdb_DATABASE_URL ??
    process.env.POSTGRES_URL ??
    process.env.POSTGRES_PRISMA_URL
  );
}

function getDb(): NeonHttpDatabase<typeof schema> {
  if (!dbInstance) {
    const connectionString = resolveDatabaseUrl();
=======
function getDb(): NeonHttpDatabase<typeof schema> {
  if (!dbInstance) {
    const connectionString = process.env.DATABASE_URL;
>>>>>>> origin/main
    if (!connectionString) {
      throw new Error(
        "No database connection string was provided. Set DATABASE_URL in your environment."
      );
    }

    const sql = neon(connectionString);
    dbInstance = drizzle(sql, { schema });
  }

  return dbInstance;
}

<<<<<<< HEAD
/** Lazily connects so Next.js can import API routes at build time without DATABASE_URL. */
=======
>>>>>>> origin/main
export const db = new Proxy({} as NeonHttpDatabase<typeof schema>, {
  get(_target, prop) {
    const value = Reflect.get(getDb(), prop);
    return typeof value === "function" ? value.bind(getDb()) : value;
  },
});
