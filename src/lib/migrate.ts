import "dotenv/config"
import { migrate } from "drizzle-orm/neon-http/migrator"
import { db } from "./db"

async function run() {
  await migrate(db, { migrationsFolder: "drizzle" })
  console.log("Migrations applied")
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
