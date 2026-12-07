import { drizzle } from "drizzle-orm/d1";
import * as schema from "../db/schema";
import type { D1Database } from "@cloudflare/workers-types";

type CloudflareContext = { cloudflare?: { env?: { DB?: D1Database } } };

export function useDB(event: { context: object }) {
  const dbBinding = (event.context as CloudflareContext).cloudflare?.env?.DB;
  if (!dbBinding) {
    throw new Error("D1 database binding not found");
  }
  return drizzle(dbBinding, { schema });
}
