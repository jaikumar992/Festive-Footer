import { PrismaClient } from "@prisma/client";

const databaseUrl =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.POSTGRES_URL;

const globalForPrisma = globalThis;

function createPrismaClient() {
  return new PrismaClient(
    databaseUrl
      ? {
          datasources: {
            db: { url: databaseUrl },
          },
        }
      : undefined,
  );
}

const prisma = globalForPrisma.prismaGlobal ?? createPrismaClient();
globalForPrisma.prismaGlobal = prisma;

export default prisma;
