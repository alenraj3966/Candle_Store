import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Singleton Prisma client, stashed on globalThis so that dev hot-reloads and
 * warm serverless invocations (Vercel) reuse one connection pool instead of
 * opening a new one each time.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to your .env file.");
  }
  // On Vercel a localhost URL can never work: catch a pasted local .env value with a clear message.
  if (process.env.VERCEL && /@(localhost|127\.0\.0\.1|\[::1\])[:/]/i.test(connectionString)) {
    throw new Error(
      "DATABASE_URL on Vercel points at localhost. Set it to your hosted Postgres URL in Project → Settings → Environment Variables, then redeploy.",
    );
  }
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

export const prisma = (globalForPrisma.prisma ??= createPrismaClient());
