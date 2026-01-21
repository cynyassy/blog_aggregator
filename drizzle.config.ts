import { defineConfig } from "drizzle-kit";
import { readConfig } from "./src/config";

function getDrizzleConfig() {
  const config = readConfig();
  return {
    schema: "./src/lib/db/schema.ts",
    out: "./src/lib/db/migrations",
    dialect: "postgresql" as "postgresql", // <-- Add 'as "postgresql"' here
    dbCredentials: {
      url: config.dbUrl,
    },
  } as const; // <-- Or add 'as const' here, this is often preferred for entire objects
}

export default defineConfig(getDrizzleConfig());