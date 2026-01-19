import "dotenv/config"

console.log("NODE VERSION:", process.version)
console.log("DATABASE_URL IN DRIZZLE:", process.env.DATABASE_URL)

export default {
  schema: "./src/lib/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
  },
}