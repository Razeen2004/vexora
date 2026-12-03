import { seedAdmin } from "./lib/admin";

// Creates the first admin account (adminuser / adminuser) if none exists yet.
seedAdmin().catch((e) => console.error("[seed] could not seed admin:", e instanceof Error ? e.message : e));
