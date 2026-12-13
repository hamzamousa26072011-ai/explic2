// server.ts only imports Vite for local development; never used on Workers.
export async function createServer() {
  throw new Error("Vite dev server is not available on Cloudflare Workers");
}
