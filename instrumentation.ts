// Runs once when the server boots. The Node-only work lives in its own file so the
// Edge bundle never tries to resolve fs/crypto/pg.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./instrumentation-node");
  }
}
