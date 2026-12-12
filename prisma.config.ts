import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Read directly rather than via env(): `prisma generate` (run on `npm install`) needs no
    // database, so a missing DATABASE_URL must not fail the install. db push / seed still need it.
    url: process.env.DATABASE_URL,
  },
});
