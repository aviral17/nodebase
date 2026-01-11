// import { PrismaClient } from "../generated/prisma/client";
// // import { PrismaClient } from "@prisma/client";

// const globalForPrisma = global as unknown as {
//   prisma: PrismaClient;
// };

// const prisma = globalForPrisma.prisma || new PrismaClient();

// if (process.env.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

// export default prisma;

// src/lib/db.ts
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  // Next.js hot-reload safety
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// create adapter from DATABASE_URL (must exist in env)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL || "",
});

// instantiate with adapter (required in Prisma v7+)
const prisma = global.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export default prisma;
