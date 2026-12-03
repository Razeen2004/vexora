// Runs once when the server boots: creates the first admin account if none exists.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { seedAdmin } = await import("./lib/admin");
    await seedAdmin();
  } catch (e) {
    console.error("[seed] could not seed admin:", e instanceof Error ? e.message : e);
  }
}
